"use client";

import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/ui/header";

export default function FeaturesPage() {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-black">
        <div className="text-white">Please sign in to access this page.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col">
      <Header />
      <div className="flex-1 p-4">
        <div className="max-w-4xl mx-auto py-8">
          <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white">
                Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-700/30 p-4 rounded-lg">
                  <h3 className="font-semibold text-emerald-400 mb-2">AI Caption Generation</h3>
                  <p className="text-gray-300 text-sm">Generate stunning captions with our AI technology.</p>
                </div>
                <div className="bg-gray-700/30 p-4 rounded-lg">
                  <h3 className="font-semibold text-emerald-400 mb-2">Style Templates</h3>
                  <p className="text-gray-300 text-sm">Choose from various aesthetic caption styles.</p>
                </div>
                <div className="bg-gray-700/30 p-4 rounded-lg">
                  <h3 className="font-semibold text-emerald-400 mb-2">Export Options</h3>
                  <p className="text-gray-300 text-sm">Export your captions in multiple formats.</p>
                </div>
              </div>
              
              <div className="mt-6">
                <Link href="/dashboard">
                  <Button variant="outline" className="border-emerald-600 text-emerald-400 hover:bg-emerald-900/30">
                    Back to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}