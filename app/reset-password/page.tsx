"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      setMessage(error ? error.message : "Your password has been updated. You can now continue to your account.");
      if (!error) setPassword("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to update your password.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-wrap"><section className="auth-card">
    <div className="eyebrow">Account recovery</div><h1>Choose a new password</h1>
    <p className="note">Use at least 8 characters. Open this page from the recovery link sent to your email.</p>
    <form onSubmit={submit}><div className="field"><label htmlFor="new-password">New password</label><input id="new-password" type="password" minLength={8} required autoComplete="new-password" value={password} onChange={event => setPassword(event.target.value)} /></div>
      <button className="button wide" disabled={busy}>{busy ? "Saving…" : "Update password"}</button></form>
    {message && <p className="note" role="status">{message}</p>}
    <p className="note"><Link href="/login">Return to sign in</Link></p>
  </section></main>;
}
