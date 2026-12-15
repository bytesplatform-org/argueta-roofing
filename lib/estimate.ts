import { formatPhone } from "@/lib/phone";

/**
 * The estimate request and the chat question. Both are checked here, then sent
 * to Web3Forms, which emails them to the address the access key belongs to.
 * This runs in the browser on purpose: Web3Forms refuses posts from a server
 * on its free plan. The key is public by design; it can only send to its owner.
 * Bots are turned away by a hidden field and by a minimum time on the form.
 */

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "8fec9436-a768-4cfa-9c43-d08855591cf9";

export type EstimateField = "name" | "phone" | "email" | "address";
export type EstimateState = {
  status: "idle" | "sent" | "invalid" | "failed";
  errors?: Partial<Record<EstimateField, string>>;
  values?: Record<string, string>;
  first?: string;
};

const text = (fd: FormData, k: string, max = 400) => String(fd.get(k) ?? "").trim().slice(0, max);

export async function requestEstimate(_prev: EstimateState, fd: FormData): Promise<EstimateState> {
  const v = {
    name: text(fd, "name", 120),
    phone: text(fd, "phone", 40),
    email: text(fd, "email", 160),
    address: text(fd, "address", 240),
    service: fd.getAll("service").map(String).join(", ").slice(0, 200),
    message: text(fd, "message", 2000),
    sms: fd.get("sms") === "on" ? "yes" : "no",
  };

  const digits = v.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const errors: EstimateState["errors"] = {};
  if (v.name.length < 2) errors.name = "Tell us who to ask for.";
  if (digits.length !== 10) errors.phone = "Enter a 10-digit phone number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "That email doesn't look right.";
  if (v.address.length < 5) errors.address = "Add the street and town of the building.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values: v };

  // a person never fills the hidden field, and takes more than 3s to type;
  // a bot is told it worked and nothing is sent
  const started = Number(fd.get("t"));
  if (text(fd, "website") || !started || Date.now() - started < 3000) return { status: "sent", first: "" };

  const ok = await send({
    subject: `Estimate request from ${v.name}`,
    name: v.name,
    phone: formatPhone(digits),
    // when given, replying to the notification replies to the customer
    ...(v.email && { email: v.email }),
    address: v.address,
    needs: v.service || "Not specified",
    message: v.message || "None",
    "ok to text": v.sms,
    source: "Website estimate form",
  });
  if (!ok) return { status: "failed", values: v };
  return { status: "sent", first: v.name.split(/\s+/)[0] };
}

/** Sends the fields through Web3Forms. False when they could not be delivered. */
async function send(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: ACCESS_KEY, ...fields }),
      signal: AbortSignal.timeout(15_000),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok || !body?.success) throw new Error(`Web3Forms ${res.status}`);
    return true;
  } catch (err) {
    console.error("[form] not sent:", (err as Error).message);
    return false;
  }
}

export type QuestionField = "name" | "phone" | "message";
export type QuestionState = {
  status: "idle" | "sent" | "invalid" | "failed";
  errors?: Partial<Record<QuestionField, string>>;
  first?: string;
  phone?: string;
  message?: string;
  sms?: boolean;
};

/** The chat panel: a question, answered by text message. */
export async function askQuestion(_prev: QuestionState, fd: FormData): Promise<QuestionState> {
  const v = {
    name: text(fd, "name", 120),
    phone: text(fd, "phone", 40),
    message: text(fd, "message", 2000),
    sms: fd.get("sms") === "on" ? "yes" : "no",
  };
  const digits = v.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const errors: QuestionState["errors"] = {};
  if (v.name.length < 2) errors.name = "Your name, please.";
  if (digits.length !== 10) errors.phone = "A 10-digit number we can text.";
  if (v.message.length < 2) errors.message = "What would you like to ask?";
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const started = Number(fd.get("t"));
  if (text(fd, "website") || !started || Date.now() - started < 2000) return { status: "sent", first: "" };

  const first = v.name.split(/\s+/)[0];
  const ok = await send({
    subject: `Website question from ${v.name}`,
    name: v.name,
    phone: formatPhone(digits),
    message: v.message,
    "ok to text": v.sms,
    source: "Website chat",
  });
  if (!ok) return { status: "failed" };
  return { status: "sent", first, phone: v.phone, message: v.message, sms: v.sms === "yes" };
}
