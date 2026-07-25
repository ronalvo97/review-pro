import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

function safeNext(raw: string | null) {
  if (!raw) return "/";
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  return raw;
}

export default function InternalLogin() {
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session && next !== "/internal-access") window.location.replace(next);
    });
  }, [next]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMessage(error.message);
      window.location.replace(next);
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: window.location.origin + next },
      });
      setBusy(false);
      setMessage(error ? error.message : "Check your inbox to confirm the account, then sign in.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-regulus-surface px-5 pt-24">
      <div className="w-full max-w-sm border border-regulus-silver-dim/20 bg-[rgba(8,8,8,0.9)] p-7">
        <p className="font-share-tech text-[0.6rem] uppercase tracking-[0.2em] text-regulus-copper-trace">
          KUNSTRIKE VOID :: INTERNAL ACCESS
        </p>
        <h1 className="mt-3 font-orbitron text-lg font-bold tracking-[0.1em] silver-gradient-text">
          {mode === "signin" ? "Owner sign in" : "Create owner account"}
        </h1>

        <form onSubmit={submit} className="mt-6 space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email"
            className="w-full border border-regulus-silver-dim/20 bg-transparent px-3 py-2.5 font-share-tech text-sm text-regulus-silver-bright placeholder:text-regulus-text-dim/60 focus:border-regulus-gold/40 focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            className="w-full border border-regulus-silver-dim/20 bg-transparent px-3 py-2.5 font-share-tech text-sm text-regulus-silver-bright placeholder:text-regulus-text-dim/60 focus:border-regulus-gold/40 focus:outline-none"
          />
          <button
            type="submit"
            disabled={busy}
            className="w-full border border-regulus-gold/50 bg-regulus-gold/10 px-4 py-2.5 font-share-tech text-xs uppercase tracking-[0.15em] text-regulus-gold transition-colors hover:bg-regulus-gold/20 disabled:opacity-50"
          >
            {busy ? "Working..." : mode === "signin" ? "Sign in" : "Sign up"}
          </button>
        </form>

        {message && (
          <p className="mt-4 font-share-tech text-xs text-regulus-silver">{message}</p>
        )}

        <button
          onClick={() => {
            setMode(mode === "signin" ? "signup" : "signin");
            setMessage(null);
          }}
          className="mt-5 font-share-tech text-[0.65rem] uppercase tracking-[0.15em] text-regulus-text-dim transition-colors hover:text-regulus-gold"
        >
          {mode === "signin" ? "Need the initial owner account?" : "Back to sign in"}
        </button>
      </div>
    </main>
  );
}
