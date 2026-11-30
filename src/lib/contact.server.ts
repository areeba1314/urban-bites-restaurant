import type { ContactMessage } from "@/lib/contact";
import { notifyOwner } from "@/lib/notify.server";

export async function saveEnquiry(d: ContactMessage) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("contact_enquiries")
    .insert({ name: d.name, email: d.email, phone: d.phone || null, subject: d.subject, message: d.message })
    .select("id")
    .single();
  if (error || !data) {
    console.error("Enquiry insert failed", error);
    return { ok: false as const, error: "We couldn't send your message. Please try again." };
  }
  const emailStatus = await notifyOwner(`New enquiry: ${d.subject}`, [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone || "—"],
    ["Subject", d.subject],
    ["Message", d.message],
  ]);
  await supabaseAdmin.from("contact_enquiries").update({ email_status: emailStatus }).eq("id", data.id);
  return { ok: true as const };
}
