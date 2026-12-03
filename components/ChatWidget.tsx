"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { business } from "@/lib/content";
import { askQuestion, type QuestionField, type QuestionState } from "@/lib/estimate";
import { formatPhone } from "@/lib/phone";

function Peak() {
  return (
    <svg viewBox="0 0 120 62" aria-hidden="true">
      <path d="M6 56L60 8L114 56" stroke="#eef1f5" />
      <path d="M30 56L60 29L90 56" stroke="#d01b27" />
    </svg>
  );
}

function Bubble() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z" />
      <path d="M8.5 9h7M8.5 12h4.5" />
    </svg>
  );
}

function Send() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Mon–Sat, 7 AM – 7 PM in East Hartford */
function inHours() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "numeric", hour12: false }).formatToParts(new Date());
  const day = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value);
  return day !== "Sun" && hour >= 7 && hour < 19;
}

/**
 * Ask a question, get a text back. A small panel off the corner, in the
 * site's own navy, that sends the question to the same lead webhook as the
 * estimate form.
 */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [state, action, pending] = useActionState<QuestionState, FormData>(askQuestion, { status: "idle" });
  const [v, setV] = useState({ name: "", phone: "", message: "" });
  const [fixed, setFixed] = useState<{ for: QuestionState; keys: string[] }>({ for: state, keys: [] });
  const fixedKeys = fixed.for === state ? fixed.keys : [];
  const opened = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);

  // the clock for the bot check starts when the panel opens
  useEffect(() => {
    if (open && !opened.current) opened.current = Date.now();
    if (open) panel.current?.querySelector<HTMLElement>("input")?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (state.status !== "invalid") return;
    const first = (["name", "phone", "message"] as QuestionField[]).find((k) => state.errors?.[k]);
    if (first) panel.current?.querySelector<HTMLElement>(`#chat-${first}`)?.focus();
  }, [state]);

  const err = (k: QuestionField) => (state.status === "invalid" && !fixedKeys.includes(k) ? state.errors?.[k] : undefined);
  const bind = (k: QuestionField) => ({
    id: `chat-${k}`,
    name: k,
    value: v[k],
    "aria-invalid": err(k) ? true : undefined,
    "aria-describedby": err(k) ? `chat-${k}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setV((s) => ({ ...s, [k]: k === "phone" ? formatPhone(e.target.value) : e.target.value }));
      if (!fixedKeys.includes(k)) setFixed({ for: state, keys: [...fixedKeys, k] });
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("t", String(opened.current));
    startTransition(() => action(fd));
  };

  const sent = state.status === "sent";

  return (
    <div className="chat" data-open={open}>
      <div
        ref={panel}
        id="chat-panel"
        className="chat-panel"
        role="dialog"
        aria-label="Ask Argueta Roofing a question"
        aria-hidden={!open}
        inert={!open}
      >
        <header className="chat-head">
          <span className="chat-mark">
            <Peak />
          </span>
          <div>
            <p className="chat-name">{business.name}</p>
            <p className="mono chat-hours" data-live={live}>
              <i aria-hidden="true" />
              Replies {business.hours}
            </p>
          </div>
          <button type="button" className="chat-x" aria-label="Close" onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className="chat-body">
          <p className="chat-msg chat-in">
            Ask us anything about your roof. Leave your number and we&apos;ll get back to you, in English or Spanish.
          </p>

          {sent ? (
            <>
              {state.message && <p className="chat-msg chat-out">{state.message}</p>}
              <p className="chat-msg chat-in chat-late" role="status">
                {state.first ? `Thanks, ${state.first}. ` : "Thanks. "}
                We&apos;ll {state.sms ? "text" : "call"} you{state.phone ? ` at ${state.phone}` : ""} during {business.hours}.
                Need us now? Call{" "}
                <a href={business.phoneHref}>{business.phone}</a>.
              </p>
            </>
          ) : (
            <form className="chat-form" onSubmit={onSubmit} noValidate>
              <div className="chat-row">
                <label className="chat-field" data-invalid={err("name") ? true : undefined}>
                  <span>Name</span>
                  <input {...bind("name")} type="text" autoComplete="name" required />
                </label>
                <label className="chat-field" data-invalid={err("phone") ? true : undefined}>
                  <span>Phone</span>
                  <input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(860) 555-0123" required />
                </label>
              </div>
              {(err("name") || err("phone")) && (
                <p className="chat-error" id={err("name") ? "chat-name-error" : "chat-phone-error"}>
                  {err("name") ?? err("phone")}
                </p>
              )}
              <label className="chat-field" data-invalid={err("message") ? true : undefined}>
                <span>Your question</span>
                <textarea {...bind("message")} rows={3} placeholder="How soon can you look at a leak?" required />
              </label>
              {err("message") && (
                <p className="chat-error" id="chat-message-error">
                  {err("message")}
                </p>
              )}

              <div className="ef-trap" aria-hidden="true">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <label className="chat-consent">
                <input type="checkbox" name="sms" />
                <span className="ef-box" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
                <span>
                  I agree to receive text messages from {business.name} about my question. Message and data rates may
                  apply; reply STOP to opt out.
                </span>
              </label>

              {state.status === "failed" && (
                <p className="chat-error" role="alert">
                  That didn&apos;t send. Try again, or call <a href={business.phoneHref}>{business.phone}</a>.
                </p>
              )}

              <button className="chat-send" type="submit" disabled={pending} aria-busy={pending}>
                <span>{pending ? "Sending…" : "Send"}</span>
                <Send />
              </button>
            </form>
          )}
        </div>
      </div>

      <button
        ref={launcher}
        type="button"
        className="chat-launch"
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close questions" : "Ask a question"}
        onClick={() => {
          setLive(inHours());
          setOpen((o) => !o);
        }}
      >
        <span className="chat-launch-icon">
          <Bubble />
        </span>
        <span className="chat-launch-x">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </span>
      </button>
    </div>
  );
}
