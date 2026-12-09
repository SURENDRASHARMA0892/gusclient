import { NextResponse } from "next/server";
import { addMessage } from "@/lib/messages-store";

export const runtime = "nodejs";

type Body = {
  name?: string;
  phone?: string;
  message?: string;
};

function validate(body: Body) {
  const name = body.name?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  if (phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Enter a valid phone number (at least 10 digits).";
  }
  if (message.length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return { name, phone, message, errors };
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { name, phone, message, errors } = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  try {
    const saved = await addMessage({ name, phone, message });
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save contact message:", error);
    return NextResponse.json(
      { error: "Could not save your message. Please try again." },
      { status: 500 }
    );
  }
}
