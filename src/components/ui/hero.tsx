"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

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
      {/* Dotted wave background elements for depth */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Dotted wave layers with depth */}
        <div className="absolute inset-0">
          {/* Back layer - large, subtle dotted waves */}
          <div className="absolute top-1/4 left-0 w-full h-1 opacity-20">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent" 
              style={{
                backgroundImage: `
                  radial-gradient(circle at 20% 50%, rgba(16, 185, 129, 0.4) 1px, transparent 1px),
                  radial-gradient(circle at 40% 30%, rgba(16, 185, 129, 0.3) 1px, transparent 1px),
                  radial-gradient(circle at 60% 70%, rgba(16, 185, 129, 0.2) 1px, transparent 1px),
                  radial-gradient(circle at 80% 40%, rgba(16, 185, 129, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '100px 100px',
                filter: 'blur(1px)'
              }}
            />
          </div>
          
          <div className="absolute top-1/3 left-0 w-full h-1 opacity-15">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-green-400 to-transparent" 
              style={{
                backgroundImage: `
                  radial-gradient(circle at 10% 60%, rgba(34, 197, 94, 0.3) 1px, transparent 1px),
                  radial-gradient(circle at 30% 20%, rgba(34, 197, 94, 0.2) 1px, transparent 1px),
                  radial-gradient(circle at 50% 80%, rgba(34, 197, 94, 0.25) 1px, transparent 1px),
                  radial-gradient(circle at 70% 30%, rgba(34, 197, 94, 0.2) 1px, transparent 1px),
                  radial-gradient(circle at 90% 70%, rgba(34, 197, 94, 0.3) 1px, transparent 1px)
                `,
                backgroundSize: '120px 120px',
                filter: 'blur(0.8px)'
              }}
            />
          </div>
          
          <div className="absolute top-2/3 left-0 w-full h-1 opacity-10">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-teal-400 to-transparent" 
              style={{
                backgroundImage: `
                  radial-gradient(circle at 15% 40%, rgba(45, 212, 191, 0.25) 1px, transparent 1px),
                  radial-gradient(circle at 35% 60%, rgba(45, 212, 191, 0.2) 1px, transparent 1px),
                  radial-gradient(circle at 55% 20%, rgba(45, 212, 191, 0.15) 1px, transparent 1px),
                  radial-gradient(circle at 75% 80%, rgba(45, 212, 191, 0.2) 1px, transparent 1px),
                  radial-gradient(circle at 95% 50%, rgba(45, 212, 191, 0.25) 1px, transparent 1px)
                `,
                backgroundSize: '140px 140px',
                filter: 'blur(0.5px)'
              }}
            />
          </div>
          
          {/* Middle layer - medium dotted waves with animation */}
          <div className="absolute top-1/2 left-0 w-full h-1 opacity-25 animate-pulse">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-emerald-600 to-transparent" 
              style={{
                backgroundImage: `
                  radial-gradient(circle at 25% 30%, rgba(5, 150, 105, 0.4) 2px, transparent 2px),
                  radial-gradient(circle at 45% 70%, rgba(5, 150, 105, 0.35) 2px, transparent 2px),
                  radial-gradient(circle at 65% 40%, rgba(5, 150, 105, 0.4) 2px, transparent 2px),
                  radial-gradient(circle at 85% 60%, rgba(5, 150, 105, 0.35) 2px, transparent 2px)
                `,
                backgroundSize: '80px 80px',
                filter: 'blur(1.2px)'
              }}
            />
          </div>
          
          {/* Front layer - smaller, more detailed dotted waves */}
          <div className="absolute top-1/5 left-0 w-full h-1 opacity-30">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent" 
              style={{
                backgroundImage: `
                  radial-gradient(circle at 5% 70%, rgba(16, 185, 129, 0.5) 1px, transparent 1px),
                  radial-gradient(circle at 25% 25%, rgba(16, 185, 129, 0.4) 1px, transparent 1px),
                  radial-gradient(circle at 45% 75%, rgba(16, 185, 129, 0.45) 1px, transparent 1px),
                  radial-gradient(circle at 65% 20%, rgba(16, 185, 129, 0.4) 1px, transparent 1px),
                  radial-gradient(circle at 85% 80%, rgba(16, 185, 129, 0.5) 1px, transparent 1px),
                  radial-gradient(circle at 95% 40%, rgba(16, 185, 129, 0.45) 1px, transparent 1px)
                `,
                backgroundSize: '60px 60px',
                filter: 'blur(0.7px)'
              }}
            />
          </div>
        </div>
        
        {/* Animated glowing orbs (preserved) */}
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
          <div className="inline-block mb-4 px-4 py-1.5 bg-emerald-900/50 text-emerald-300 rounded-full text-sm font-medium border border-emerald-700">
            🎬 AI-Powered Caption Generator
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
                  You're signed in as {user?.primaryEmailAddress?.emailAddress || (user?.fullName || "User")}.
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