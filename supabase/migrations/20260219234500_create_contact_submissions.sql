create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  company text,
  stores text,
  interest text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists contact_submissions_email_idx on public.contact_submissions (email);
create index if not exists contact_submissions_created_at_idx on public.contact_submissions (created_at desc);

create or replace function public.set_contact_submissions_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_contact_submissions_updated_at on public.contact_submissions;
create trigger trg_contact_submissions_updated_at
before update on public.contact_submissions
for each row
execute function public.set_contact_submissions_updated_at();

alter table public.contact_submissions enable row level security;

comment on table public.contact_submissions is 'Website contact form submissions from retailctrl.com';
