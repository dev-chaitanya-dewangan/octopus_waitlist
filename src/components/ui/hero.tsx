"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="text-white text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Highly visible dotted wave background elements for depth */}
      <div className="absolute inset-0 overflow-hidden z-0">
        {/* Main dotted background layer - more prominent */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 10% 20%, rgba(16, 185, 129, 0.7) 2.5px, transparent 2.5px),
              radial-gradient(circle at 30% 40%, rgba(16, 185, 129, 0.6) 2.5px, transparent 2.5px),
              radial-gradient(circle at 50% 60%, rgba(16, 185, 129, 0.8) 2.5px, transparent 2.5px),
              radial-gradient(circle at 70% 30%, rgba(16, 185, 129, 0.6) 2.5px, transparent 2.5px),
              radial-gradient(circle at 90% 70%, rgba(16, 185, 129, 0.7) 2.5px, transparent 2.5px),
              radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.5) 2.5px, transparent 2.5px),
              radial-gradient(circle at 40% 10%, rgba(16, 185, 129, 0.4) 2.5px, transparent 2.5px),
              radial-gradient(circle at 60% 90%, rgba(16, 185, 129, 0.5) 2.5px, transparent 2.5px),
              radial-gradient(circle at 80% 50%, rgba(16, 185, 129, 0.7) 2.5px, transparent 2.5px),
              radial-gradient(circle at 5% 50%, rgba(16, 185, 129, 0.4) 2.5px, transparent 2.5px),
              radial-gradient(circle at 95% 20%, rgba(16, 185, 129, 0.5) 2.5px, transparent 2.5px)
            `,
            backgroundSize: '70px 70px',
            opacity: 0.15
          }}
        />
        
        {/* Second layer with different pattern */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 15% 30%, rgba(34, 197, 94, 0.6) 2px, transparent 2px),
              radial-gradient(circle at 25% 70%, rgba(34, 197, 94, 0.4) 2px, transparent 2px),
              radial-gradient(circle at 45% 25%, rgba(34, 197, 94, 0.5) 2px, transparent 2px),
              radial-gradient(circle at 65% 75%, rgba(34, 197, 94, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 85% 40%, rgba(34, 197, 94, 0.5) 2px, transparent 2px),
              radial-gradient(circle at 5% 80%, rgba(34, 197, 94, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 95% 60%, rgba(34, 197, 94, 0.4) 2px, transparent 2px),
              radial-gradient(circle at 35% 10%, rgba(34, 197, 94, 0.4) 2px, transparent 2px),
              radial-gradient(circle at 55% 90%, rgba(34, 197, 94, 0.3) 2px, transparent 2px),
              radial-gradient(circle at 75% 15%, rgba(34, 197, 94, 0.5) 2px, transparent 2px)
            `,
            backgroundSize: '90px 90px',
            opacity: 0.12,
            transform: 'rotate(15deg)'
          }}
        />
        
        {/* Third layer with larger spacing for depth */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 35%, rgba(45, 212, 191, 0.5) 3px, transparent 3px),
              radial-gradient(circle at 40% 65%, rgba(45, 212, 191, 0.3) 3px, transparent 3px),
              radial-gradient(circle at 60% 25%, rgba(45, 212, 191, 0.4) 3px, transparent 3px),
              radial-gradient(circle at 80% 75%, rgba(45, 212, 191, 0.2) 3px, transparent 3px),
              radial-gradient(circle at 10% 55%, rgba(45, 212, 191, 0.3) 3px, transparent 3px),
              radial-gradient(circle at 90% 45%, rgba(45, 212, 191, 0.3) 3px, transparent 3px),
              radial-gradient(circle at 30% 5%, rgba(45, 212, 191, 0.2) 3px, transparent 3px),
              radial-gradient(circle at 70% 95%, rgba(45, 212, 191, 0.2) 3px, transparent 3px),
              radial-gradient(circle at 50% 50%, rgba(45, 212, 191, 0.4) 3px, transparent 3px),
              radial-gradient(circle at 5% 25%, rgba(45, 212, 191, 0.3) 3px, transparent 3px)
            `,
            backgroundSize: '110px 110px',
            opacity: 0.08,
            transform: 'rotate(-10deg)'
          }}
        />
      </div>
      
      {/* Animated glowing orbs - positioned above the dotted background */}
      <div className="absolute inset-0 z-10 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-emerald-400/20 to-green-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-r from-emerald-500/20 to-teal-600/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          animate={{
            scale: [1.1, 0.8, 1.1],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <motion.div
          className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-r from-green-500/20 to-lime-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
          animate={{
            scale: [0.8, 1.3, 0.8],
            rotate: [360, 0, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center mb-4 px-4 py-1.5 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-medium border border-emerald-700 space-x-2">
            <Image 
              src={process.env.NEXT_PUBLIC_LOGO_URL || "https://cdn-icons-png.flaticon.com/512/6565/6565893.png"} 
              alt="Octopus-Clips Logo" 
              width={20} 
              height={20} 
            />
            <span>🎬 AI-Powered Caption Generator</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">Aesthetic Captions</span> for Your Clips in Seconds
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Octopus-Clips uses advanced AI to generate stunning, on-brand captions that make your content stand out. 
            Perfect for creators, marketers, and storytellers who want to elevate their visual content.
          </p>

          {/* Authentication Options */}
          <div className="max-w-md mx-auto mb-12">
            {!user ? (
              <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 p-6">
                <CardContent className="p-0">
                  <p className="text-gray-300 mb-6">
                    Sign in or create an account to get started with Octopus-Clips.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/sign-in" className="w-full">
                      <Button 
                        size="lg" 
                        className="w-full px-6 py-6 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-lg shadow-emerald-500/20"
                      >
                        Sign In
                      </Button>
                    </Link>
                    
                    <Link href="/sign-up" className="w-full">
                      <Button 
                        size="lg" 
                        variant="outline" 
                        className="w-full px-6 py-6 rounded-full border-emerald-600 text-emerald-400 hover:bg-emerald-900/30"
                      >
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-emerald-500/30 p-6"
              >
                <div className="text-2xl mb-2">👋</div>
                <h3 className="text-xl font-semibold text-emerald-400 mb-2">Welcome back!</h3>
                <p className="text-gray-300 mb-4">
                  You&apos;re signed in as {user?.primaryEmailAddress?.emailAddress || (user?.fullName || "User")}.
                </p>
                <div className="space-y-3">
                  <Link href="/dashboard">
                    <Button 
                      className="w-full bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-emerald-500/20"
                    >
                      Go to Dashboard
                    </Button>
                  </Link>
                  <div className="mt-4">
                    <Link href="/">
                      <Button 
                        variant="outline" 
                        className="w-full border-emerald-600 text-emerald-400 hover:bg-emerald-900/30"
                      >
                        Back to Home
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>


        

      </div>
    </div>
  );
};

export default Hero;