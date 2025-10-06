"use client";

import { SignUp } from "@clerk/nextjs";
import Header from "@/components/ui/header";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col">
      <Header />
      <div className="flex justify-center items-center flex-1">
        <SignUp 
          path="/sign-up" 
          routing="path"
          appearance={{
            elements: {
              card: "bg-gray-800/50 backdrop-blur-sm border-gray-700 shadow-2xl",
              headerTitle: "text-white",
              headerSubtitle: "text-gray-400",
              socialButtonsBlockButton: "bg-gray-700 hover:bg-gray-600 text-white border-gray-600",
              socialButtonsBlockButtonText: "text-white",
              formFieldInput: "bg-gray-700/50 border-gray-600 text-white placeholder:text-gray-400",
              formFieldLabel: "text-gray-300",
              buttonPrimary: "bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-emerald-500/20",
              footerActionText: "text-gray-400",
              footerActionLink: "text-emerald-400 hover:text-emerald-300",
              formButtonPrimary: "bg-gradient-to-r from-emerald-600 to-green-700 hover:from-emerald-700 hover:to-green-800 text-white shadow-emerald-500/20",
              dividerLine: "bg-gray-700",
              dividerText: "bg-gray-800/50 text-gray-400"
            }
          }}
          fallbackRedirectUrl="/"
          signUpFallbackRedirectUrl="/"
          signInUrl="/sign-in"
          afterSignUpUrl="/dashboard"
        />
      </div>
    </div>
  );
}
