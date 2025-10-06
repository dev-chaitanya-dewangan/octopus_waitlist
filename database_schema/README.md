# Database Schema Documentation

This project uses Supabase as the database provider. The schema is defined in the migration script.

## Tables

### `users` table
Stores user information from Clerk authentication.

- `clerk_user_id` (text, primary key): Clerk user ID from Clerk auth system
- `email` (text, not null, unique): Primary email from Clerk
- `full_name` (text): Full name from Clerk
- `created_at` (timestamp): When user was added to the DB (defaults to now())
- `updated_at` (timestamp): Last update timestamp (auto-updated with trigger)

### `waitlist` table  
Stores waitlist entries with a foreign key reference to the users table.

- `id` (uuid, primary key): Unique entry ID (auto-generated)
- `clerk_user_id` (text, not null, references users): Foreign key to users table (on delete cascade)
- `email` (text, not null): Email (from Clerk or user input)
- `name` (text): Full name (optional)
- `status` (text): Track status (defaults to 'pending', values could be pending, confirmed, rejected, joined)
- `notes` (text): Admin notes
- `created_at` (timestamp): Entry created timestamp (defaults to now())
- `updated_at` (timestamp): Updated timestamp (auto-updated with trigger)

## Constraints and Indexes

- `unique_user_email`: Unique constraint to prevent duplicate entries per user/email combination
- `idx_waitlist_clerk_user_id`: Index for fast lookup by Clerk user ID
- `idx_waitlist_email`: Index for fast lookup by email
- Triggers to auto-update `updated_at` on row updates for both tables

## Migration Script

The `migration_script.sql` file contains all the SQL commands to create the database structure and can be run in your Supabase SQL editor.

## Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Copy the Project URL and Service Role Key to your environment variables
3. Run the migration script in the SQL editor (Database > SQL Editor)