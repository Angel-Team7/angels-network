-- Angels Network — Supabase Postgres schema (v1)
-- Run in Supabase SQL editor (EU project). RLS enabled; policies are starting points.
-- Naming: snake_case. All tables have created_at; user-owned rows reference auth.users.

-- ============ enums ============
create type volunteer_kind as enum ('local', 'relocating');           -- local vs coming into the region
create type vetting_status as enum ('none', 'submitted', 'in_review', 'approved', 'rejected');
create type application_status as enum ('interested', 'applied', 'accepted', 'declined', 'withdrawn', 'completed');
create type opportunity_status as enum ('draft', 'open', 'full', 'closed');
create type member_role as enum ('volunteer', 'coordinator', 'admin');

-- ============ profiles (1:1 with auth.users) ============
create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  avatar_url text,
  bio text,
  role member_role not null default 'volunteer',
  kind volunteer_kind not null default 'local',
  town text,                              -- Baixo Alentejo town, or origin if relocating
  languages text[] default '{pt}',
  skills text[] default '{}',             -- e.g. driving, conversation, music, cooking
  interests text[] default '{}',          -- causes/activities
  availability jsonb default '{}'::jsonb, -- {mon:[am,pm], ...}
  vetting vetting_status not null default 'none',
  hours_total numeric default 0,
  onboarded boolean default false,
  created_at timestamptz default now()
);

-- ============ organisations / programs (Community Angels + partners) ============
create table orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  about text,
  logo_url text,
  town text,
  created_at timestamptz default now()
);

-- ============ opportunities (the "job board") ============
create table opportunities (
  id uuid primary key default gen_random_uuid(),
  org_id uuid references orgs on delete cascade,
  created_by uuid references profiles,
  title text not null,
  summary text,
  description text,
  cause text,                             -- companionship, transport, events, admin...
  skills_needed text[] default '{}',
  town text,
  lat double precision, lng double precision,
  starts_at timestamptz, ends_at timestamptz,
  recurring text,                         -- 'weekly' | 'one-off' | ...
  spots int default 1,
  spots_taken int default 0,
  requires_vetting boolean default true,  -- elderly-facing => true
  status opportunity_status not null default 'open',
  image_url text,
  created_at timestamptz default now()
);
create index on opportunities (status, town, cause);

-- ============ applications / RSVPs ============
create table applications (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid references opportunities on delete cascade,
  volunteer_id uuid references profiles on delete cascade,
  status application_status not null default 'interested',
  message text,
  created_at timestamptz default now(),
  unique (opportunity_id, volunteer_id)
);

-- ============ shifts + hours logging ============
create table shifts (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid references opportunities on delete cascade,
  volunteer_id uuid references profiles on delete cascade,
  starts_at timestamptz, ends_at timestamptz,
  status text default 'scheduled',        -- scheduled | done | cancelled | no_show
  created_at timestamptz default now()
);
create table hours_log (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid references profiles on delete cascade,
  opportunity_id uuid references opportunities,
  shift_id uuid references shifts,
  hours numeric not null,
  note text,
  logged_at timestamptz default now()
);

-- ============ messaging (coordinator <-> volunteer) ============
create table threads (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid references opportunities,
  created_at timestamptz default now()
);
create table thread_members (thread_id uuid references threads on delete cascade, profile_id uuid references profiles on delete cascade, primary key (thread_id, profile_id));
create table messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid references threads on delete cascade,
  sender_id uuid references profiles,
  body text not null,
  created_at timestamptz default now()
);
create index on messages (thread_id, created_at);

-- ============ vetting (safeguarding gate) ============
create table vetting_submissions (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid references profiles on delete cascade,
  registo_criminal_url text,              -- stored in private bucket
  references_json jsonb,
  status vetting_status not null default 'submitted',
  reviewed_by uuid references profiles,
  reviewed_at timestamptz,
  created_at timestamptz default now()
);

-- ============ recognition (badges / milestones) ============
create table badges (id text primary key, label text, description text, icon text, threshold_hours numeric);
create table volunteer_badges (volunteer_id uuid references profiles on delete cascade, badge_id text references badges, earned_at timestamptz default now(), primary key (volunteer_id, badge_id));

-- ============ relocation hub (people coming into the region) ============
create table relocation_interest (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid references profiles on delete cascade,
  from_location text,
  available_from date, duration_weeks int,
  needs_housing boolean default false,
  motivation text,
  status text default 'new',
  created_at timestamptz default now()
);

-- ============ RLS (enable + starter policies) ============
alter table profiles enable row level security;
alter table opportunities enable row level security;
alter table applications enable row level security;
alter table messages enable row level security;
alter table vetting_submissions enable row level security;
alter table relocation_interest enable row level security;

create policy "profiles self read/write" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "profiles public read basic" on profiles for select using (true);
create policy "opportunities public read open" on opportunities for select using (status = 'open' or auth.uid() = created_by);
create policy "applications own" on applications for all using (auth.uid() = volunteer_id) with check (auth.uid() = volunteer_id);
create policy "vetting own" on vetting_submissions for all using (auth.uid() = volunteer_id) with check (auth.uid() = volunteer_id);
create policy "relocation own" on relocation_interest for all using (auth.uid() = volunteer_id) with check (auth.uid() = volunteer_id);
-- coordinator/admin elevated policies + storage buckets (avatars public, registo_criminal private) added in migration 02.

-- ============ trigger: auto-create profile on signup ============
create or replace function handle_new_user() returns trigger language plpgsql security definer as $$
begin insert into profiles (id, full_name) values (new.id, new.raw_user_meta_data->>'full_name'); return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();
