import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const email = (body as { email?: unknown })?.email;

  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }

  // Stub: log the signup for now. Swap this for a real provider call
  // (Mailchimp, Buttondown, ConvertKit, etc.) when one is wired up.
  console.log(`[newsletter] new signup: ${email}`);

  return NextResponse.json({ success: true });
}
