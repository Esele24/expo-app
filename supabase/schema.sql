-- -- Enquiry dashboard — database schema.
-- --
-- -- Paste this whole file into the Supabase SQL editor and run it once.
-- --
-- -- Shape: one database can serve several client businesses. `business_members`
-- -- decides who sees what, and Row Level Security enforces it on the server.
-- -- Filtering in the app would only be a suggestion — anyone can read the anon
-- -- key out of a shipped bundle. RLS is the part that actually holds.

-- create extension if not exists "pgcrypto";

-- -- ---------------------------------------------------------------- businesses

-- create table if not exists public.businesses (
--   id         uuid primary key default gen_random_uuid(),
--   name       text not null,
--   created_at timestamptz not null default now()
-- );

-- -- Which Supabase auth users can see which business. A row here is what turns a
-- -- signed-up account into an owner who sees their enquiries and nobody else's.
-- create table if not exists public.business_members (
--   business_id uuid not null references public.businesses(id) on delete cascade,
--   user_id     uuid not null references auth.users(id) on delete cascade,
--   created_at  timestamptz not null default now(),
--   primary key (business_id, user_id)
-- );

-- -- ----------------------------------------------------------------- enquiries

-- create table if not exists public.enquiries (
--   id          uuid primary key default gen_random_uuid(),
--   business_id uuid not null references public.businesses(id) on delete cascade,
--   received_at timestamptz not null default now(),
--   name        text not null,
--   email       text not null,
--   phone       text not null default '',
--   message     text not null,
--   source      text not null default 'website',
--   replied     boolean not null default false,
--   replied_at  timestamptz
-- );

-- -- The list is always "this business, newest first" — index it that way.
-- create index if not exists enquiries_business_received_idx
--   on public.enquiries (business_id, received_at desc);

-- -- ------------------------------------------------------------------- security

-- alter table public.businesses      enable row level security;
-- alter table public.business_members enable row level security;
-- alter table public.enquiries       enable row level security;

-- -- Helper: the businesses the calling user belongs to.
-- -- security definer so the policy on enquiries can read business_members
-- -- without needing its own policy to allow it first.
-- create or replace function public.my_business_ids()
-- returns setof uuid
-- language sql
-- stable
-- security definer
-- set search_path = public
-- as $$
--   select business_id from public.business_members where user_id = auth.uid();
-- $$;

-- drop policy if exists "members read their business" on public.businesses;
-- create policy "members read their business"
--   on public.businesses for select
--   to authenticated
--   using (id in (select public.my_business_ids()));

-- drop policy if exists "members read their membership" on public.business_members;
-- create policy "members read their membership"
--   on public.business_members for select
--   to authenticated
--   using (user_id = auth.uid());

-- drop policy if exists "members read their enquiries" on public.enquiries;
-- create policy "members read their enquiries"
--   on public.enquiries for select
--   to authenticated
--   using (business_id in (select public.my_business_ids()));

-- -- Update is deliberately narrow: an owner marks an enquiry handled, and that
-- -- is all. No insert and no delete policy exists for authenticated users, so
-- -- the app cannot invent or destroy a lead even if someone tampers with it.
-- -- Inserts come from the Flask server using the service role key, which
-- -- bypasses RLS by design.
-- drop policy if exists "members update their enquiries" on public.enquiries;
-- create policy "members update their enquiries"
--   on public.enquiries for update
--   to authenticated
--   using (business_id in (select public.my_business_ids()))
--   with check (business_id in (select public.my_business_ids()));

-- -- ---------------------------------------------------------------- first setup
-- --
-- -- After running the above:
-- --   1. Authentication -> Users -> Add user (email + password). That is the
-- --      login the business owner will use.
-- --   2. Run the two statements below, with the email you just created.
-- --
-- -- insert into public.businesses (name) values ('Bright Smile Dental');
-- --
-- -- insert into public.business_members (business_id, user_id)
-- -- select b.id, u.id
-- -- from public.businesses b, auth.users u
-- -- where b.name = 'Bright Smile Dental'
-- --   and u.email = 'owner@example.com';
