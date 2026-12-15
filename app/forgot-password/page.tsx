"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: location.origin + "/auth/callback?next=/reset-password",
      });
      setMessage(error ? error.message : "If an account exists for this email, a password recovery link has been sent.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to request password recovery.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-wrap"><section className="auth-card">
    <div className="eyebrow">Account recovery</div><h1>Reset your password</h1>
    <p className="note">Enter the email address associated with your account. We’ll send a recovery link if an account is registered.</p>
    <form onSubmit={submit}><div className="field"><label htmlFor="recovery-email">Email address</label><input id="recovery-email" type="email" required autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} /></div>
      <button className="button wide" disabled={busy}>{busy ? "Please wait…" : "Send recovery link"}</button></form>
    {message && <p className="note" role="status">{message}</p>}
    <p className="note"><Link href="/login">← Back to sign in</Link></p>
  </section></main>;
}
