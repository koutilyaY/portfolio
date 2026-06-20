"use client";

import { useActionState } from "react";
import { Lock, Loader2 } from "lucide-react";
import { login } from "./actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <div className="min-h-screen grid place-items-center px-5">
      <div className="glass gradient-border w-full max-w-sm rounded-2xl p-8">
        <div className="flex items-center gap-3">
          <div
            className="grid h-10 w-10 place-items-center rounded-xl"
            style={{ background: "linear-gradient(135deg, var(--neon-purple), var(--neon-cyan))" }}
          >
            <Lock size={18} className="text-[#0a0a0f]" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Admin access</h1>
            <p className="text-xs text-white/45">Private analytics dashboard</p>
          </div>
        </div>

        <form action={formAction} className="mt-6 space-y-3">
          <label htmlFor="password" className="sr-only">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            required
            autoFocus
            className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-neon-cyan/60 focus:ring-1 focus:ring-neon-cyan/40"
          />

          {state?.error && (
            <p className="text-xs text-red-400" role="alert">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#0a0a0f] transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            style={{ background: "linear-gradient(110deg, var(--neon-magenta), var(--neon-cyan))" }}
          >
            {pending ? <Loader2 size={16} className="animate-spin" /> : <Lock size={16} />}
            {pending ? "Verifying…" : "Enter"}
          </button>
        </form>
      </div>
    </div>
  );
}
