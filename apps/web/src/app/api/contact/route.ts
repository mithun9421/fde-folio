import { NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  message: string;
  type?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) return { ok: false, error: "Invalid payload." };
  const b = body as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const email = typeof b.email === "string" ? b.email.trim() : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  if (!name || name.length > 100) return { ok: false, error: "Name is required (max 100 chars)." };
  if (!EMAIL_RE.test(email) || email.length > 200) return { ok: false, error: "A valid email is required." };
  if (!message || message.length > 4000) return { ok: false, error: "Message is required (max 4000 chars)." };
  return {
    ok: true,
    data: {
      name,
      email,
      message,
      company: typeof b.company === "string" ? b.company.trim().slice(0, 100) : undefined,
      type: typeof b.type === "string" ? b.type.trim().slice(0, 50) : undefined,
    },
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const result = validate(body);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // Not configured — client falls back to a mailto: link.
    return NextResponse.json({ error: "Email delivery not configured." }, { status: 503 });
  }

  const { data } = result;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `[Portfolio] ${data.type ?? "Inquiry"} — ${data.name}`,
      text: `${data.message}\n\n— ${data.name}${data.company ? ` (${data.company})` : ""}\n${data.email}`,
    }),
  });

  if (!response.ok) {
    console.error("Resend error:", response.status, await response.text());
    return NextResponse.json({ error: "Failed to send. Try the email link instead." }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
