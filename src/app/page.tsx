"use client";
import Hero from "@/components/ui/hero";
import Header from "@/components/ui/header";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col">
      <Header />
      <Hero />
    </div>
  );
}
