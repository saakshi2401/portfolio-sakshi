"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, ArrowRight, Eye, EyeOff } from "lucide-react";
import WashiTape from "@/components/ui/WashiTape";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (res.ok) {
        router.push("/admin/dashboard");
      } else {
        setError(data.error || "Login failed");
      }
    } catch (e) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-center items-center p-6 bg-grid-paper relative">
      
      {/* Decorative stickers */}
      <div className="absolute top-10 right-10 bg-accent-cream p-4 border border-black/10 rounded-sm shadow-sm rotate-[4deg] font-handwriting hidden md:block">
        🔒 Security Level: High
      </div>

      {/* Central Login Card styled as a sticky scrapbook note */}
      <div className="relative w-full max-w-sm bg-accent-yellow p-8 pt-12 rounded-lg border border-black/10 shadow-[4px_16px_36px_rgba(0,0,0,0.08)] flex flex-col items-center rotate-[-1deg] hover:rotate-[0deg] transition-transform duration-300">
        
        {/* Pinned tape on top */}
        <WashiTape color="bg-accent-pink/40" className="top-[-14px] left-1/2 transform -translate-x-1/2 w-32 h-8" angle={-3} />
        
        <div className="flex items-center justify-center p-3 bg-white rounded-full border border-black/5 shadow-sm mb-4">
          <ShieldCheck className="w-8 h-8 text-accent-pink" />
        </div>

        <h1 className="font-serif text-2xl font-bold text-text-nearblack text-center mb-1">
          Admin Login
        </h1>
        <p className="font-handwriting text-base text-text-nearblack/50 text-center mb-6">
          saved progress requires credentials.
        </p>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          <div className="flex flex-col">
            <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
              Username:
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. sakshipatil24"
              required
              className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-handwriting text-xl text-text-nearblack/90 py-1 transition-colors bg-transparent placeholder-black/20"
            />
          </div>

          <div className="flex flex-col relative">
            <label className="font-handwriting text-lg text-text-nearblack/60 font-bold block mb-1">
              Password:
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border-b-2 border-black/10 focus:border-accent-pink outline-none font-handwriting text-xl text-text-nearblack/90 py-1 transition-colors bg-transparent placeholder-black/20 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-1 bottom-1 text-text-nearblack/40 hover:text-text-nearblack transition-colors"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {error && (
            <p className="text-xs font-semibold text-red-500 font-sans text-center">
              ⚠ {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full group px-6 py-3 bg-text-nearblack hover:bg-black text-bg-warm font-semibold rounded-lg shadow-md transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
          >
            {loading ? "Authenticating..." : "Open Vault"}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </form>
        
      </div>
      
    </main>
  );
}
