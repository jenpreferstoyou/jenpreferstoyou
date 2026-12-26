"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success">("success");
  const [busy, setBusy] = useState(false);

  function showError(error: unknown) {
    const detail = error instanceof Error ? error.message : "An unexpected error occurred.";
    setMessage(detail);
    setMessageType("error");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;

        setMessage("Signed in successfully. Opening your account…");
        setMessageType("success");
        const requestedNext = new URLSearchParams(window.location.search).get("next");
        const next = requestedNext && requestedNext.startsWith("/") && !requestedNext.startsWith("//") ? requestedNext : "/";
        window.location.assign(next);
        return;
      }

      const normalizedUsername = username.trim().toLowerCase();
      if (!/^[a-z0-9_]{3,24}$/.test(normalizedUsername)) throw new Error("Username must be 3–24 characters and use only letters, numbers, or underscores.");
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback`, data: { username: normalizedUsername, display_name: normalizedUsername } },
      });
      if (error) throw error;

      if (data.session) {
        setMessage("Your account has been created. Opening the website…");
        setMessageType("success");
        window.location.assign("/");
        return;
      }

      setMessage("Registration submitted. Please check your email inbox (and spam folder) for the verification link before signing in.");
      setMessageType("success");
    } catch (error) {
      showError(error);
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    if (busy) return;
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (error) {
      showError(error);
      setBusy(false);
    }
  }

  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <div className="eyebrow">Welcome under the umbrella</div>
        <h1>{mode === "signin" ? "Sign in" : "Create your account"}</h1>
        <p className="note">An account is optional. You can read all public writings without signing in. Create an account only if you want personal reader features.</p>

        <form onSubmit={submit}>
          {mode === "signup" && <div className="field"><label htmlFor="account-username">Unique username</label><input id="account-username" type="text" required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" /><span className="note">3–24 letters, numbers, or underscores. Usernames are case-insensitive.</span></div>}
          <div className="field">
            <label htmlFor="account-email">Email address</label>
            <input id="account-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="account-password">Password</label>
            <input id="account-password" type="password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "signin" ? "current-password" : "new-password"} />
          </div>
          <button className="button wide" type="submit" disabled={busy}>
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        <div style={{ height: 12 }} />
        <button className="button secondary wide" type="button" onClick={google} disabled={busy}>Continue with Google</button>

        {message && (
          <p className="note" role="status" aria-live="polite" style={{ color: messageType === "error" ? "#b42318" : undefined }}>
            {message}
          </p>
        )}

        <p className="note"><a href="/forgot-password">Forgot your password?</a></p>
        <p className="note" style={{ marginTop: 22 }}>
          {mode === "signin" ? "New here? " : "Already registered? "}
          <button type="button" style={{ border: 0, background: "none", textDecoration: "underline", cursor: "pointer" }} disabled={busy} onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }}>
            {mode === "signin" ? "Create an account" : "Sign in"}
          </button>
        </p>
        <p className="note"><a href="/">← Back to home</a></p><p className="note">Public reading is open to everyone. No account is required to browse publications.</p>
      </section>
    </main>
  );
}
