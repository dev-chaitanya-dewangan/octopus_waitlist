"use client";

import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Header from "@/components/ui/header";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeUser = async () => {
      if (isLoaded && user) {
        // Ensure user is in Supabase database (only adds if they don't exist)
        try {
          const response = await fetch("/api/user", {
            method: "POST",
          });
          
          if (!response.ok) {
            const errorData = await response.json();
            console.error("Error ensuring user in database:", errorData.error);
          } else {
            const result = await response.json();
            console.log(result.message); // Log whether user was added or already existed
          }
        } catch (err) {
          console.error("Error calling user API:", err);
        } finally {
          setLoading(false);
        }
      } else if (isLoaded && !user) {
        // If user is not authenticated, redirect to home
        router.push("/");
        setLoading(false);
      } else if (isLoaded) {
        setLoading(false);
      }
    };

    initializeUser();
  }, [user, isLoaded, router]);

  // Show loading state while checking authentication and initializing user
  if (!isLoaded || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  // If user is not authenticated, redirect to home (this is just a safety check)
  if (!user) {
    return null; // The redirect effect will handle the navigation
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col">
      <Header />
      <div className="flex-1 p-4">
        <div className="max-w-4xl mx-auto py-8">
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">
                Welcome to Your Dashboard
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-gray-700/30 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-emerald-400 mb-2">User Information</h3>
                  <p className="text-gray-300">Name: {user?.fullName || "Not provided"}</p>
                  <p className="text-gray-300">Email: {user?.primaryEmailAddress?.emailAddress || "Not provided"}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/dashboard/features">
                    <Button className="bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white">
                      Explore Features
                    </Button>
                  </Link>
                  <Link href="/">
                    <Button variant="outline" className="border-emerald-600 text-emerald-400 hover:bg-emerald-900/30">
                      Back to Home
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}