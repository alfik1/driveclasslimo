"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ADMIN_ROUTES } from "@/constants/admin";
import { LOGO } from "@/constants/site";
import { adminApi } from "@/lib/admin-api";

/** Admin sign-in page: email and password, checked by the Node.js API. */
export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already signed in: go straight to the dashboard
  useEffect(() => {
    adminApi
      .me()
      .then(() => router.replace(ADMIN_ROUTES.home))
      .catch(() => {});
  }, [router]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);
    try {
      await adminApi.login(email, password);
      router.replace(ADMIN_ROUTES.home);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <div className="admin-card">
        <Image className="admin-logo" src={LOGO.src} alt={LOGO.alt} width={LOGO.width} height={LOGO.height} priority />
        <p className="admin-eyebrow">Admin panel</p>
        <h1 className="display admin-title">Sign in</h1>
        <p className="admin-lead">Enter your details to manage Drive Class Limo.</p>

        <form className="admin-form" onSubmit={submit} noValidate>
          <label className="admin-field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="username"
              placeholder="admin@driveclasslimo.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="admin-field">
            <span>Password</span>
            <span className="admin-password">
              <input
                type={show ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
              <button type="button" onClick={() => setShow((value) => !value)} aria-pressed={show}>
                {show ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <p className="admin-error" role="alert" aria-live="polite">
            {error}
          </p>

          <button className="admin-submit" type="submit" disabled={loading || !email || !password}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </main>
  );
}
