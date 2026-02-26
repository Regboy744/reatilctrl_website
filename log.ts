import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from "jsr:@supabase/supabase-js@2"

interface ContactFormData {
  name?: string
  email?: string
  company?: string
  stores?: string
  interest?: string
  message?: string
}

const FALLBACK_ALLOWED_ORIGINS = [
  "https://retailctrl.com",
  "https://www.retailctrl.com",
  "http://localhost:4321",
  "http://127.0.0.1:4321",
]

function getAllowedOrigins(): string[] {
  const raw = Deno.env.get("ALLOWED_ORIGINS")
  if (!raw) {
    return FALLBACK_ALLOWED_ORIGINS
  }

  const parsed = raw
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean)

  return parsed.length > 0 ? parsed : FALLBACK_ALLOWED_ORIGINS
}

function getCorsHeaders(origin: string | null, allowedOrigins: string[]): HeadersInit {
  const allowOrigin = origin && allowedOrigins.includes(origin)
    ? origin
    : allowedOrigins[0]

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "Content-Type, Authorization, x-client-info, apikey",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  }
}

function validateEmail(email: string): boolean {
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)
}

function sanitizeText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") {
    return null
  }

  const trimmed = value.trim()
  if (!trimmed) {
    return null
  }

  return trimmed.slice(0, maxLength)
}

function jsonResponse(status: number, body: Record<string, unknown>, headers: HeadersInit): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...headers,
      "Content-Type": "application/json",
    },
  })
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin")
  const allowedOrigins = getAllowedOrigins()
  const corsHeaders = getCorsHeaders(origin, allowedOrigins)
  const isAllowedOrigin = !origin || allowedOrigins.includes(origin)

  if (req.method === "OPTIONS") {
    if (!isAllowedOrigin) {
      return jsonResponse(403, { error: "Origin not allowed" }, corsHeaders)
    }
    return new Response(null, { status: 204, headers: corsHeaders })
  }

  if (!isAllowedOrigin) {
    return jsonResponse(403, { error: "Origin not allowed" }, corsHeaders)
  }

  if (req.method !== "POST") {
    return jsonResponse(405, { error: "Method not allowed" }, corsHeaders)
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL")
  const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")

  if (!supabaseUrl || !supabaseServiceRoleKey) {
    return jsonResponse(500, { error: "Server is not configured correctly" }, corsHeaders)
  }

  try {
    const payload = (await req.json()) as ContactFormData

    const name = sanitizeText(payload.name, 120)
    const email = sanitizeText(payload.email, 254)?.toLowerCase()
    const company = sanitizeText(payload.company, 120)
    const stores = sanitizeText(payload.stores, 40)
    const interest = sanitizeText(payload.interest, 80)
    const message = sanitizeText(payload.message, 4000)

    if (!name) {
      return jsonResponse(400, { error: "Name is required" }, corsHeaders)
    }

    if (!email || !validateEmail(email)) {
      return jsonResponse(400, { error: "A valid email is required" }, corsHeaders)
    }

    const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
      },
    })

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
    const { count, error: rateLimitError } = await supabase
      .from("contact_submissions")
      .select("id", { count: "exact", head: true })
      .eq("email", email)
      .gte("created_at", oneHourAgo)

    if (rateLimitError) {
      console.error("Rate limit check failed", rateLimitError)
      return jsonResponse(500, { error: "Failed to process submission" }, corsHeaders)
    }

    if ((count ?? 0) >= 5) {
      return jsonResponse(429, { error: "Too many submissions. Please try again later." }, corsHeaders)
    }

    const { error: insertError } = await supabase
      .from("contact_submissions")
      .insert({
        name,
        email,
        company,
        stores,
        interest,
        message,
      })

    if (insertError) {
      console.error("Insert failed", insertError)
      return jsonResponse(500, { error: "Failed to save submission" }, corsHeaders)
    }

    // Send email notification via Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY")
    const notifyEmail = Deno.env.get("NOTIFY_EMAIL") || "info@retailctrl.com"

    console.log("[DEBUG] RESEND_API_KEY present:", !!resendApiKey, "length:", resendApiKey?.length ?? 0)
    console.log("[DEBUG] NOTIFY_EMAIL:", notifyEmail)

    if (resendApiKey) {
      try {
        const emailHtml = `
          <h2>New Contact Form Submission</h2>
          <table style="border-collapse:collapse;width:100%;max-width:600px;font-family:sans-serif;">
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">${name}</td></tr>
            <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;"><a href="mailto:${email}">${email}</a></td></tr>
            ${company ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Company</td><td style="padding:8px;border:1px solid #ddd;">${company}</td></tr>` : ""}
            ${stores ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Stores</td><td style="padding:8px;border:1px solid #ddd;">${stores}</td></tr>` : ""}
            ${interest ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Interest</td><td style="padding:8px;border:1px solid #ddd;">${interest}</td></tr>` : ""}
            ${message ? `<tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Message</td><td style="padding:8px;border:1px solid #ddd;">${message}</td></tr>` : ""}
          </table>
          <p style="color:#666;font-size:12px;margin-top:16px;">Submitted at ${new Date().toISOString()}</p>
        `

        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Retail Ctrl <notifications@send.retailctrl.com>",
            to: [notifyEmail],
            subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`,
            html: emailHtml,
            reply_to: email,
          }),
        })

        if (!resendRes.ok) {
          const errBody = await resendRes.text()
          console.error("[DEBUG] Resend email failed", resendRes.status, errBody)
        } else {
          const okBody = await resendRes.json()
          console.log("[DEBUG] Resend email sent successfully", JSON.stringify(okBody))
        }
      } catch (emailError) {
        // Log but don't fail the request — the submission is already saved
        console.error("[DEBUG] Email notification failed", emailError)
      }
    }

    return jsonResponse(
      200,
      {
        success: true,
        message: "Thank you for your enquiry. We will be in touch within 24 hours.",
      },
      corsHeaders
    )
  } catch (error) {
    console.error("Unexpected error", error)
    return jsonResponse(500, { error: "An unexpected error occurred" }, corsHeaders)
  }
})