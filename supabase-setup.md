# Supabase Configuration and Setup

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Getting Your Supabase Credentials

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Navigate to **Project Settings** > **API**
4. Copy the following values:
   - **Project URL**: This is your `NEXT_PUBLIC_SUPABASE_URL`
   - **anon key**: This is your `NEXT_PUBLIC_SUPABASE_ANON_KEY` (for client-side operations)
   - **service_role key**: This is your `SUPABASE_SERVICE_ROLE_KEY` (for server-side operations with full access)

## Supabase Client Configuration

The server-side client is configured in `src/lib/supabaseServer.ts` with proper authentication settings:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  throw new Error('Missing Supabase environment variables. Check .env.local file.');
}

export const supabaseServer = createClient(
  supabaseUrl,
  supabaseServiceRoleKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    }
  }
);
```

## Best Practices

- Always use the `NEXT_PUBLIC_` prefix for client-accessible variables
- Never expose `SUPABASE_SERVICE_ROLE_KEY` on the client-side
- The service role key bypasses Row Level Security (RLS) policies, so keep it secure
- The server client with service role key should only be used in server-side contexts (API routes, server components)

## Setup Instructions

After updating your environment variables:

1. Delete the `.next` folder to clear the build cache:
   ```bash
   rm -rf .next  # On Windows: rmdir /s .next
   ```

2. Restart your development server:
   ```bash
   npm run dev
   ```

3. Verify the environment variables are loaded correctly by checking the console output if needed.

## For Production Deployment

When deploying to Vercel or other platforms, make sure to add all environment variables in:
- Project Settings → Environment Variables
- Add for Production, Preview, and Development environments

## Troubleshooting

- If you get "Invalid supabaseUrl" error, verify that your `NEXT_PUBLIC_SUPABASE_URL` is a valid HTTP or HTTPS URL
- Ensure there are no extra spaces or characters in your environment variables
- Make sure the `.env.local` file is in the root of your project and not committed to version control