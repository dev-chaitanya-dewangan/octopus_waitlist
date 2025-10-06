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

    // Check if user already exists in the database
    const { data: existingUser, error: fetchError } = await supabaseServer
      .from("users")
      .select("clerk_user_id")
      .eq("clerk_user_id", userId)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 means no rows returned
      console.error("Error checking existing user:", fetchError);
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    let message = "User found in database.";
    let status = 200;

    // Only insert the user if they don't already exist
    if (!existingUser) {
      const { error: insertError } = await supabaseServer
        .from("users")
        .insert({
          clerk_user_id: userId,
          email: userEmail,
          full_name: userName || null,
          created_at: new Date().toISOString(),
        });

      if (insertError) {
        console.error("Error inserting user:", insertError);
        return NextResponse.json({ error: insertError.message }, { status: 500 });
      }
      
      message = "User successfully added to database!";
      status = 201; // 201 indicates creation
    }

    return NextResponse.json(
      { message, userExists: !!existingUser },
      { status }
    );
  } catch (err) {
    console.error("User creation API Error:", err);
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}