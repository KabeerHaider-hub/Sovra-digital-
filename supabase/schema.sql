-- SOVRA DIGITAL: lead + audit storage (Supabase / Postgres)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null check (source in ('contact','chat','audit')),
  email text not null,
  name text,
  company text,
  website text,
  industry text,
  services text[],
  budget text,
  goals text,
  meta jsonb,
  status text not null default 'new' check (status in ('new','qualified','call_booked','proposal','won','lost'))
);

-- Only the server (service role) may read or write. No public access.
alter table public.leads enable row level security;
-- (no policies = anon/authenticated roles have no access; service role bypasses RLS)

create index if not exists leads_created_at_idx on public.leads (created_at desc);

-- Future: Growth OS client accounts with role-based access
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.client_members (
  client_id uuid references public.clients(id) on delete cascade,
  user_id uuid not null, -- auth.users.id
  role text not null check (role in ('owner','viewer','sovra_admin')),
  primary key (client_id, user_id)
);
alter table public.clients enable row level security;
alter table public.client_members enable row level security;
create policy "members read their client" on public.clients for select
  using (exists (select 1 from public.client_members m where m.client_id = id and m.user_id = auth.uid()));
create policy "members read own membership" on public.client_members for select using (user_id = auth.uid());
