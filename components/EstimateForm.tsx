"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { business } from "@/lib/content";
import { requestEstimate, type EstimateField, type EstimateState } from "@/lib/estimate";

const NEEDS = ["Leak or repair", "Full replacement", "Inspection", "Demolition", "Asbestos removal", "Not sure yet"];

/** (470) 624-1232 as you type */
function formatPhone(raw: string) {
  const d = raw.replace(/\D/g, "").replace(/^1/, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

function Field({
  n,
  name,
  label,
  hint,
  error,
  wide,
  children,
}: {
  n: string;
  name: string;
  label: string;
  hint?: string;
  error?: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="ef-field" data-wide={wide || undefined} data-invalid={error ? true : undefined}>
      <label htmlFor={`ef-${name}`}>
        <span className="mono">{n}</span>
        {label}
        {hint && <em>{hint}</em>}
      </label>
      <div className="ef-line">{children}</div>
      {error && (
        <p className="ef-error" id={`ef-${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * The estimate request, set on the night panel beside the phone number.
 * Each field is a numbered line on the sheet; the jobs are picked, not typed.
 */
export default function EstimateForm() {
  const [state, action, pending] = useActionState<EstimateState, FormData>(requestEstimate, { status: "idle" });
  const [v, setV] = useState({ name: "", phone: "", email: "", address: "", message: "" });
  const [needs, setNeeds] = useState<string[]>([]);
  // an error goes away as soon as its field is edited
  const [fixed, setFixed] = useState<{ for: EstimateState; keys: string[] }>({ for: state, keys: [] });
  const fixedKeys = fixed.for === state ? fixed.keys : [];
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    started.current = Date.now();
  }, []);

  // after a failed check, take the visitor to the first field to fix
  useEffect(() => {
    if (state.status === "invalid") {
      const first = (["name", "phone", "email", "address"] as EstimateField[]).find((k) => state.errors?.[k]);
      if (first) form.current?.querySelector<HTMLElement>(`#ef-${first}`)?.focus();
    }
    if (state.status === "sent") done.current?.focus();
  }, [state]);

  const err = (k: EstimateField) =>
    state.status === "invalid" && !fixedKeys.includes(k) ? state.errors?.[k] : undefined;
  const bind = (k: keyof typeof v) => ({
    id: `ef-${k}`,
    name: k,
    value: v[k],
    "aria-invalid": err(k as EstimateField) ? true : undefined,
    "aria-describedby": err(k as EstimateField) ? `ef-${k}-error` : undefined,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setV((s) => ({ ...s, [k]: k === "phone" ? formatPhone(e.target.value) : e.target.value }));
      if (!fixedKeys.includes(k)) setFixed({ for: state, keys: [...fixedKeys, k] });
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("t", String(started.current));
    startTransition(() => action(fd));
  };

  if (state.status === "sent") {
    return (
      <div className="form-card ef-done" ref={done} tabIndex={-1} role="status">
        <svg className="ef-check" viewBox="0 0 52 52" aria-hidden="true">
          <circle cx="26" cy="26" r="24" />
          <path d="M15 27l7 7 15-16" />
        </svg>
        <p className="mono ef-kicker">Request received</p>
        <h3>{state.first ? `Thanks, ${state.first}. It's in.` : "Thanks. It's in."}</h3>
        <p className="ef-done-copy">
          We&apos;ll call you to set a time to walk the roof. Calls go out {business.hours}.
        </p>
        <a className="ef-done-call" href={business.phoneHref}>
          Need us sooner? Call {business.phone}
          <Arrow />
        </a>
      </div>
    );
  }

  return (
    <form ref={form} className="form-card ef" onSubmit={onSubmit} noValidate aria-label="Request a free estimate">
      <header className="ef-head">
        <p className="mono">Estimate request</p>
        <p className="mono ef-terms">Free · Written · On site</p>
      </header>

      <div className="ef-grid">
        <Field n="01" name="name" label="Your name" error={err("name")}>
          <input {...bind("name")} type="text" autoComplete="name" placeholder="Full name" required />
        </Field>
        <Field n="02" name="phone" label="Phone" error={err("phone")}>
          <input {...bind("phone")} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(860) 555-0123" required />
        </Field>
        <Field n="03" name="address" label="Property address" error={err("address")} wide>
          <input {...bind("address")} type="text" autoComplete="street-address" placeholder="Street, town" required />
        </Field>
        <Field n="04" name="email" label="Email" hint="optional" error={err("email")} wide>
          <input {...bind("email")} type="email" autoComplete="email" placeholder="you@company.com" />
        </Field>

        <div className="ef-field ef-needs" data-wide role="group" aria-labelledby="ef-needs-label">
          <p className="ef-label" id="ef-needs-label">
            <span className="mono">05</span>
            What do you need?
            <em>pick any</em>
          </p>
          <div className="ef-chips">
            {NEEDS.map((n) => (
              <label key={n} className="ef-chip">
                <input
                  type="checkbox"
                  name="service"
                  value={n}
                  checked={needs.includes(n)}
                  onChange={(e) => setNeeds((s) => (e.target.checked ? [...s, n] : s.filter((x) => x !== n)))}
                />
                <span>{n}</span>
              </label>
            ))}
          </div>
        </div>

        <Field n="06" name="message" label="Anything we should know?" hint="optional" wide>
          <textarea {...bind("message")} rows={3} placeholder="Roof type, size, where it leaks, best time to call" />
        </Field>
      </div>

      {/* people leave this empty; bots fill it */}
      <div className="ef-trap" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="ef-consent">
        <input type="checkbox" name="sms" />
        <span className="ef-box" aria-hidden="true">
          <svg viewBox="0 0 16 16">
            <path d="M3.5 8.5l3 3 6-7" />
          </svg>
        </span>
        <span>
          Text me about this request. By giving my number I agree to receive text messages from {business.name}. Message
          and data rates may apply; reply STOP to opt out.
        </span>
      </label>

      {state.status === "failed" && (
        <p className="ef-alert" role="alert">
          That didn&apos;t go through on our end. Please try again, or call{" "}
          <a href={business.phoneHref}>{business.phone}</a>.
        </p>
      )}

      <button className="ef-submit" type="submit" disabled={pending} aria-busy={pending}>
        <span>{pending ? "Sending…" : "Request my free estimate"}</span>
        <i aria-hidden="true">
          <Arrow />
        </i>
      </button>
      <p className="mono ef-note">We reply {business.hours}.</p>
    </form>
  );
}
