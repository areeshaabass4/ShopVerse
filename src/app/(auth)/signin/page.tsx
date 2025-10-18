"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const { signIn } = useUser();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    // Simulate login
    signIn(email);
    router.push("/"); // Redirect to home
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[90%] max-w-md border-t-4 border-[#D62828]">
        <h2 className="text-3xl font-bold text-center text-[#D62828] mb-6">
          Sign In
        </h2>

        {error && (
          <p className="text-red-500 text-center text-sm mb-4">{error}</p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Sign in with Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:border-[#F7B801] focus:ring-[#F7B801] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 focus:border-[#F7B801] focus:ring-[#F7B801] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#D62828] hover:bg-[#b71c1c] text-white py-2 rounded-lg transition font-medium"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Or continue as a guest — no sign-in required.
        </p>

        <button
          onClick={() => router.push("/")}
          className="w-full mt-3 border border-[#F7B801] text-[#D62828] hover:bg-[#fff5e6] py-2 rounded-lg transition font-medium"
        >
          Continue as Guest
        </button>
      </div>
    </div>
  );
}
