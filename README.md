# Waitlist Octopus

A Next.js application for managing user waitlists with Clerk authentication and Supabase database.

## Getting Started

First, set up your environment variables:

1. Create a `.env.local` file in the root directory with your Supabase and Clerk credentials:
   ```env
   # Clerk Authentication - Get these from https://dashboard.clerk.com
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   
   # Supabase Database
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

2. Set up Clerk authentication:
   - Create a free account at [clerk.com](https://clerk.com)
   - Create a new application in the Clerk dashboard
   - Copy the Publishable Key and Secret Key to your environment variables

3. Set up your Supabase database:
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Copy your Project URL and Service Role Key to the environment variables
   - Run the migration script in `database_schema/migration_script.sql` in your Supabase SQL editor

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Architecture

- **Frontend**: Next.js 15 with App Router
- **Authentication**: Clerk for user authentication and management
- **Database**: Supabase PostgreSQL database
- **Styling**: Tailwind CSS with shadcn/ui components
- **Type Safety**: TypeScript

## Database Schema

The database schema is documented in `database_schema/README.md` and includes:
- A `users` table for storing Clerk user information
- A `waitlist` table for tracking waitlist entries with foreign key references

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Clerk Documentation](https://clerk.com/docs) - user authentication
- [Supabase Documentation](https://supabase.com/docs) - database and authentication
- [Tailwind CSS](https://tailwindcss.com/docs) - utility-first CSS framework

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
