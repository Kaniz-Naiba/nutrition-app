"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // default role must match enum in User model
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "Registration failed");
        return;
      }

      router.push("/auth/login");
    } catch (err) {
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col">
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="w-full max-w-md rounded-2xl bg-white shadow-xl border-t-4 border-yellow-400 p-8">
          <h1 className="mb-6 text-center text-3xl font-bold text-black">
            Create Your Account
          </h1>

          {error && (
            <div className="mb-4 rounded-md bg-red-100 p-3 text-sm text-black text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-black">
            {/* Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-black">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 text-black"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1 block text-sm font-medium text-black">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email address"
                className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 text-black"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 block text-sm font-medium text-black">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter a secure password"
                className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 text-black"
              />
            </div>

            {/* Role selection */}
            <div>
              <label className="mb-1 block text-sm font-medium text-black">
                Select Your Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 focus:ring-2 focus:ring-green-500 text-black"
              >
                <option value="user">General User</option>
                <option value="nutritionist">Nutritionist / Dietitian</option>
                <option value="researcher">Researcher / Healthcare Professional</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-green-600 py-3 text-white font-semibold hover:bg-green-700 transition"
            >
              Register Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="mb-3 text-sm text-black">Or sign up with Google</p>
            <button
              onClick={() => signIn("google", { callbackUrl: "/tracker" })}
              className="w-full rounded-lg border border-yellow-400 bg-yellow-300 py-3 text-black font-semibold hover:bg-yellow-400 transition"
            >
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
