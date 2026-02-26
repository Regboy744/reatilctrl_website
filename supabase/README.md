# Supabase Recovery Notes

This folder stores the contact form backend so you can redeploy quickly after a Supabase reset.

**Project:** `whgeqsgbgypsxvatxwiq` (website project — separate from the main backend)

## Files

- `migrations/20260219234500_create_contact_submissions.sql`: creates the `contact_submissions` table.
- `functions/contact-form/index.ts`: Edge Function used by the marketing site contact form.

## Re-apply after a reset

1. Apply migrations to your project.

```bash
supabase db push --project-ref whgeqsgbgypsxvatxwiq
```

2. Deploy the edge function.

```bash
supabase functions deploy contact-form --project-ref whgeqsgbgypsxvatxwiq --no-verify-jwt
```

3. Set required secrets.

```bash
supabase secrets set RESEND_API_KEY="re_your_api_key_here" --project-ref whgeqsgbgypsxvatxwiq
# Optional: override the notification recipient (defaults to info@retailctrl.com)
supabase secrets set NOTIFY_EMAIL="info@retailctrl.com" --project-ref whgeqsgbgypsxvatxwiq
# Optional: lock CORS to your domains
supabase secrets set ALLOWED_ORIGINS="https://retailctrl.com,https://www.retailctrl.com,http://localhost:4321" --project-ref whgeqsgbgypsxvatxwiq
```

4. Ensure your frontend env is set.

Copy `.env.example` to `.env` and set:

- `PUBLIC_SUPABASE_URL` (defaults to `https://whgeqsgbgypsxvatxwiq.supabase.co`)
- `PUBLIC_CONTACT_FORM_ENDPOINT` (optional override)
