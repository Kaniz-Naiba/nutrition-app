"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleCredentialsLogin = async (e) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError(res.error);
    } else {
      router.push("/tracker");
    }
  };

  const handleGoogleLogin = () => signIn("google"); // Redirect handled in NextAuth

  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-xl border-t-4 border-yellow-400 p-8">
          <h1 className="mb-6 text-center text-3xl font-bold text-black">Login</h1>

          {error && (
            <div className="mb-4 rounded-md bg-red-100 p-3 text-sm text-black text-center">
              {error}
            </div>
          )}

          {/* Credentials Login */}
          <form onSubmit={handleCredentialsLogin} className="space-y-5 text-black">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-green-500 text-black"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 rounded border border-gray-300 focus:ring-2 focus:ring-green-500 text-black"
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white p-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Login
            </button>
          </form>

          {/* Google Login */}
          <div className="mt-6 text-center">
            <p className="mb-3 text-sm text-black">Or sign in with Google</p>
            <button
              onClick={handleGoogleLogin}
              className="w-full bg-yellow-300 text-green-800 p-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
            >
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
