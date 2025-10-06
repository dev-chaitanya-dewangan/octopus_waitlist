"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

export default function SSOCallbackPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const fallbackRedirectUrl = searchParams.get("sign_up_fallback_redirect_url") || "/";

  useEffect(() => {
    if (isLoaded && !user) {
      // If user is not logged in after callback, redirect to fallback URL
      router.push(fallbackRedirectUrl);
    } else if (user && isLoaded) {
      // Add user to Supabase if they don't exist
      const addUserToDatabase = async () => {
        try {
          await fetch("/api/user", {
            method: "POST",
          });
        } catch (err) {
          console.error("Error calling user API:", err);
        } finally {
          setLoading(false);
        }
      };

      addUserToDatabase();
    }
  }, [user, isLoaded, router, fallbackRedirectUrl]);

  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
          <p>Processing your sign-up...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black p-4">
        <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-700 bg-gray-800/50 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-xl font-semibold text-red-400 mb-2">Sign-up failed</h2>
            <p className="text-gray-300 mb-6">{error}</p>
            <Link href="/sign-up">
              <Button 
                className="w-full bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-emerald-500/20"
              >
                Try Again
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (user && !loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black p-4">
        <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-700 bg-gray-800/50 backdrop-blur-sm">
          <CardContent className="p-8 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-xl font-semibold text-emerald-400 mb-2">Successfully signed up</h2>
            <p className="text-gray-300 mb-6">
              Welcome! Your account has been created successfully.
            </p>
            
            <div className="space-y-4">
              <Link href="/dashboard">
                <Button 
                  className="w-full bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-emerald-500/20"
                >
                  Go to Dashboard
                </Button>
              </Link>
              
              <Link href="/">
                <Button 
                  variant="outline"
                  className="w-full border-emerald-600 text-emerald-400 hover:bg-emerald-900/30"
                >
                  Go to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black">
      <div className="text-white text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
        <p>Verifying your status...</p>
      </div>
    </div>
  );
}