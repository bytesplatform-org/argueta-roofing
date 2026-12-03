"use server";

/**
 * The estimate request. The form posts here; a valid request is forwarded as
 * JSON to LEAD_WEBHOOK_URL (a GoHighLevel "Inbound Webhook" workflow trigger,
 * or any endpoint that takes a POST). Bots are turned away by a hidden field
 * and by a minimum time on the form.
 */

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

  // a person never fills the hidden field, and takes more than 3s to type
  const started = Number(fd.get("t"));
  if (text(fd, "website") || !started || Date.now() - started < 3000) return { status: "sent", first: "" };

  const digits = v.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  const errors: EstimateState["errors"] = {};
  if (v.name.length < 2) errors.name = "Tell us who to ask for.";
  if (digits.length !== 10) errors.phone = "Enter a 10-digit phone number.";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = "That email doesn't look right.";
  if (v.address.length < 5) errors.address = "Add the street and town of the building.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values: v };

  const lead = {
    ...v,
    phone: `+1${digits}`,
    first_name: v.name.split(/\s+/)[0],
    last_name: v.name.split(/\s+/).slice(1).join(" "),
    source: "Website estimate form",
    submitted_at: new Date().toISOString(),
  };

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[estimate] LEAD_WEBHOOK_URL is not set; request not forwarded.");
      return { status: "sent", first: lead.first_name };
    }
    console.error("[estimate] LEAD_WEBHOOK_URL is not set.");
    return { status: "failed", values: v };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (err) {
    console.error("[estimate] forward failed:", (err as Error).message);
    return { status: "failed", values: v };
  }
  return { status: "sent", first: lead.first_name };
}
