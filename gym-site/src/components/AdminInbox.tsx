"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { ContactMessage } from "@/lib/messages-store";

function formatTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminInbox() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadError, setLoadError] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(false);

  const loadMessages = useCallback(async () => {
    setLoadingMessages(true);
    setLoadError("");
    try {
      const res = await fetch("/api/admin/messages", { credentials: "include" });
      if (res.status === 401) {
        setAuthed(false);
        setMessages([]);
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        setLoadError(data?.error ?? "Could not load messages.");
        return;
      }
      const data = (await res.json()) as { messages: ContactMessage[] };
      setAuthed(true);
      setMessages(data.messages ?? []);
    } catch {
      setLoadError("Network error while loading messages.");
    } finally {
      setLoadingMessages(false);
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void loadMessages();
  }, [loadMessages]);

  const onLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!res.ok) {
        setLoginError(data?.error ?? "Login failed.");
        return;
      }
      setPassword("");
      setAuthed(true);
      await loadMessages();
    } catch {
      setLoginError("Network error during login.");
    } finally {
      setLoggingIn(false);
    }
  };

  const onLogout = async () => {
    await fetch("/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });
    setAuthed(false);
    setMessages([]);
  };

  if (checking) {
    return (
      <main className="section-pad min-h-screen bg-ink py-16 text-fog">
        <p className="font-display text-sm tracking-wideish text-fog-muted">
          Checking session…
        </p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="section-pad flex min-h-screen items-center justify-center bg-ink py-16 text-fog">
        <form
          onSubmit={onLogin}
          className="w-full max-w-md border border-line bg-ink-soft p-8"
        >
          <p className="font-display text-xs tracking-wideish text-lime">
            MR FITNESS
          </p>
          <h1 className="mt-2 font-display text-3xl tracking-wideish text-fog">
            Admin Login
          </h1>
          <p className="mt-2 text-sm text-fog-muted">
            Enter the admin password to view contact form messages.
          </p>
          <label
            htmlFor="admin-password"
            className="mt-8 block font-display text-xs tracking-wideish text-fog-muted"
          >
            PASSWORD
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-fog outline-none focus:border-lime"
            required
          />
          {loginError && (
            <p className="mt-3 text-sm text-red-400">{loginError}</p>
          )}
          <button
            type="submit"
            disabled={loggingIn}
            className="mt-6 w-full bg-lime px-6 py-3 font-display text-sm tracking-wideish text-ink transition-colors hover:bg-lime-soft disabled:opacity-60"
          >
            {loggingIn ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="section-pad min-h-screen bg-ink py-12 text-fog sm:py-16">
      <div className="mx-auto flex max-w-4xl flex-col gap-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="font-display text-xs tracking-wideish text-lime">
              MR FITNESS
            </p>
            <h1 className="mt-1 font-display text-3xl tracking-wideish text-fog sm:text-4xl">
              Contact Inbox
            </h1>
            <p className="mt-2 text-sm text-fog-muted">
              {messages.length} message{messages.length === 1 ? "" : "s"} ·
              newest first
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => void loadMessages()}
              className="border border-line-strong px-4 py-2 font-display text-xs tracking-wideish text-fog transition-colors hover:border-lime hover:text-lime"
            >
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void onLogout()}
              className="border border-line-strong px-4 py-2 font-display text-xs tracking-wideish text-fog transition-colors hover:border-lime hover:text-lime"
            >
              Log out
            </button>
          </div>
        </header>

        {loadingMessages && (
          <p className="text-sm text-fog-muted">Loading messages…</p>
        )}
        {loadError && <p className="text-sm text-red-400">{loadError}</p>}

        {!loadingMessages && messages.length === 0 && !loadError && (
          <p className="border border-line bg-ink-soft p-8 text-sm text-fog-muted">
            No messages yet. Submissions from the website contact form will
            appear here.
          </p>
        )}

        <ul className="space-y-4">
          {messages.map((msg) => (
            <li
              key={msg.id}
              className="border border-line bg-ink-soft p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl tracking-wideish text-fog">
                  {msg.name}
                </h2>
                <time
                  dateTime={msg.createdAt}
                  className="font-display text-[10px] tracking-wideish text-fog-dim"
                >
                  {formatTime(msg.createdAt)}
                </time>
              </div>
              <a
                href={`tel:${msg.phone.replace(/\D/g, "")}`}
                className="mt-2 inline-block text-sm text-lime hover:underline"
              >
                {msg.phone}
              </a>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-fog-soft/90">
                {msg.message}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
