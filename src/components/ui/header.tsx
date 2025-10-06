"use client";

import { UserButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 border-b">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-md flex items-center justify-center bg-emerald-600">
          <Image 
            src="/logo.png" 
            alt="Octopus-Clips Logo" 
            width={24} 
            height={24} 
            className="rounded-md"
          />
        </div>
        <h1 className="text-xl font-semibold text-white font-mono">Octopus-Clips</h1>
      </div>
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
