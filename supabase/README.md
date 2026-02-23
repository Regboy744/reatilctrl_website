# Supabase Recovery Notes

This folder stores the contact form backend so you can redeploy quickly after a Supabase reset.

## Files

- `migrations/20260219234500_create_contact_submissions.sql`: creates the `contact_submissions` table.
- `functions/contact-form/index.ts`: Edge Function used by the marketing site contact form.

## Re-apply after a reset

1. Apply migrations to your project.

```bash
supabase db push --project-ref <your-project-ref>
```

2. Deploy the edge function.

```bash
supabase functions deploy contact-form --project-ref <your-project-ref> --no-verify-jwt
```

3. (Optional) lock CORS to your domains.

```bash
supabase secrets set ALLOWED_ORIGINS="https://retailctrl.com,https://www.retailctrl.com,http://localhost:4321" --project-ref <your-project-ref>
```

4. Ensure your frontend env is set.

Copy `.env.example` to `.env` and set:

- `PUBLIC_SUPABASE_URL`
- `PUBLIC_CONTACT_FORM_ENDPOINT` (optional override)
