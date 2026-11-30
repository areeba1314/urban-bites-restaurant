// Sends owner notification emails through Resend when RESEND_API_KEY is set.
// Returns "sent", "skipped" (no key configured) or "failed" — never throws.
import { notificationEmail } from "@/data/restaurant";

export type EmailStatus = "sent" | "skipped" | "failed";

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function notifyOwner(subject: string, rows: [string, string][], extraHtml = ""): Promise<EmailStatus> {
  const key = process.env["RESEND_API_KEY"];
  if (!key) return "skipped";
  const from = process.env["RESEND_FROM"] ?? "Urban Bites <onboarding@resend.dev>";
  const html = `<div style="font-family:Arial,sans-serif;color:#222"><h2 style="color:#e8641b">${esc(subject)}</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="font-weight:bold;vertical-align:top">${esc(k)}</td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>${extraHtml}</div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [notificationEmail], subject, html }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return "failed";
    }
    return "sent";
  } catch (e) {
    console.error("Resend request failed", e);
    return "failed";
  }
}

export function itemsTableHtml(lines: { name: string; quantity: number; unitPrice: number; lineTotal: number }[]) {
  const rs = (n: number) => `Rs. ${n.toLocaleString("en-PK")}`;
  return `<h3>Items</h3><table cellpadding="6" border="1" style="border-collapse:collapse"><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>${lines
    .map((l) => `<tr><td>${esc(l.name)}</td><td>${l.quantity}</td><td>${rs(l.unitPrice)}</td><td>${rs(l.lineTotal)}</td></tr>`)
    .join("")}</table>`;
}
