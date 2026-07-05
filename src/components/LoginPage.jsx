"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Train, Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError("Please enter both email and password.");
      return;
    }

    const success = login(form.email, form.password);
    if (success) {
      router.push("/");
    } else {
      setError("Invalid credentials. Please try demo@metro.in / metro123");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-16 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 lg:flex-row">
        <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/20 p-3">
              <Train className="h-8 w-8 text-cyan-300" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-200">
                Delhi Metro
              </p>
              <h1 className="text-2xl font-semibold">Welcome back</h1>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-200">Email</span>
              <div className="flex items-center rounded-xl border border-white/10 bg-slate-900/70 px-3 py-3">
                <Mail className="mr-2 h-5 w-5 text-slate-400" />
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent outline-none"
                  placeholder="you@example.com"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-200">
                Password
              </span>
              <div className="flex items-center rounded-xl border border-white/10 bg-slate-900/70 px-3 py-3">
                <Lock className="mr-2 h-5 w-5 text-slate-400" />
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  className="w-full bg-transparent outline-none"
                  placeholder="••••••••"
                />
              </div>
            </label>

            {error ? <p className="text-sm text-rose-300">{error}</p> : null}

            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold transition hover:opacity-90">
              Sign in <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 text-sm text-slate-300">
            <ShieldCheck className="h-4 w-4" /> Secure login for your saved
            routes and profile.
          </div>
        </div>

        <div className="w-full max-w-md rounded-3xl border border-cyan-400/20 bg-slate-900/60 p-8">
          <h2 className="text-xl font-semibold">Why login?</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li>• Save favourite stations and routes</li>
            <li>• Access quick trip planning on any device</li>
            <li>• Get a more personalised metro experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
