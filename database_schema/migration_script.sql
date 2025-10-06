-- Enable extension for UUID generation
create extension if not exists "pgcrypto";

-- =============================
-- Table: users
-- =============================
create table if not exists users (
    clerk_user_id text primary key,                  -- Clerk user ID (from Clerk auth)
    email text not null unique,                      -- Primary email from Clerk
    full_name text,                                  -- Full name from Clerk
    created_at timestamp default now(),             -- When user was added to the DB
    updated_at timestamp default now()              -- Last update timestamp
);

-- Trigger to auto-update `updated_at` on row update
create or replace function update_users_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language 'plpgsql';

drop trigger if exists trigger_update_users_updated_at on users;

create trigger trigger_update_users_updated_at
before update on users
for each row execute procedure update_users_updated_at();

-- =============================
-- Table: waitlist
-- =============================
create table if not exists waitlist (
    id uuid primary key default gen_random_uuid(),   -- Unique entry ID
    clerk_user_id text not null references users(clerk_user_id) on delete cascade, 
    email text not null,                              -- Email (from Clerk or user input)
    name text,                                       -- Full name (optional)
    status text default 'pending',                   -- Track status (pending, confirmed, rejected)
    notes text,                                      -- Admin notes
    created_at timestamp default now(),              -- Entry created timestamp
    updated_at timestamp default now()               -- Updated timestamp for future updates
);

-- Unique constraint to prevent duplicate entries per user/email
alter table waitlist add constraint unique_user_email unique(clerk_user_id, email);

-- Index for fast lookup by Clerk user ID
create index if not exists idx_waitlist_clerk_user_id on waitlist(clerk_user_id);

-- Index for fast lookup by email
create index if not exists idx_waitlist_email on waitlist(email);

-- Trigger to auto-update `updated_at` on row update
create or replace function update_waitlist_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language 'plpgsql';

drop trigger if exists trigger_update_waitlist_updated_at on waitlist;

create trigger trigger_update_waitlist_updated_at
before update on waitlist
for each row execute procedure update_waitlist_updated_at();
