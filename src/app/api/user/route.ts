import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";
import { currentUser } from "@clerk/nextjs/server";

export async function POST(req: Request) {
  try {
    const user = await currentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = user.id;
    const userEmail = user.primaryEmailAddress?.emailAddress;
    const userName = user.fullName;

    if (!userEmail) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    // Upsert user record to ensure user exists in the users table
    // This uses 'onConflict' to update if the user already exists, or insert if they don't
    const { error: userError } = await supabaseServer
      .from("users")
      .upsert({
        clerk_user_id: userId,
        email: userEmail,
        full_name: userName || null,
        created_at: new Date().toISOString(),
      }, { onConflict: 'clerk_user_id' });

    if (userError) {
      console.error("Error upserting user:", userError);
      return NextResponse.json({ error: userError.message }, { status: 500 });
    }

    return NextResponse.json(
      { message: "User successfully added to database!" },
      { status: 200 }
    );
  } catch (err) {
    console.error("User creation API Error:", err);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}