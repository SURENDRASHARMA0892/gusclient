import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { listMessages } from "@/lib/messages-store";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const messages = await listMessages();
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Failed to list messages:", error);
    return NextResponse.json(
      { error: "Could not load messages." },
      { status: 500 }
    );
  }
}
