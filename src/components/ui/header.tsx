"use client";

import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between p-4 border-b">
      <h1 className="text-xl font-semibold">Waitlist Octopus</h1>
      <div>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <Link href="/sign-in" className="text-sm text-blue-600">
            Sign In
          </Link>
        </SignedOut>
      </div>
    </header>
  );
}
