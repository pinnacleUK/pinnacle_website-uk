-- Enquiries from the website form (/api/enquiry).
-- Run in Supabase: SQL Editor > New query > paste > Run.
-- Project region: London (eu-west-2).

create table if not exists public.enquiries (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  -- "where" is an SQL keyword, so the column is where_from: 'uk' or 'abroad'.
  where_from    text not null check (where_from in ('uk', 'abroad')),
  name          text not null check (char_length(name) between 2 and 100),
  phone         text not null check (char_length(phone) between 7 and 25),
  email         text check (email is null or char_length(email) <= 200),
  visa_end_date date,
  country       text check (country is null or char_length(country) <= 80),
  qualification text,
  ielts         text check (ielts is null or char_length(ielts) <= 20),
  intake        text not null default 'asap',
  source_page   text,
  status        text not null default 'new' check (status in ('new', 'contacted', 'applied', 'closed'))
);

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

-- Row Level Security on, with NO policies: the public (anon) key can't read or
-- write anything. The website inserts with the service role key on the server.
alter table public.enquiries enable row level security;
