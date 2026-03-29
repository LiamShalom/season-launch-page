import { NextResponse } from "next/server";
import { z } from "zod";
import { addToWaitlist } from "@/lib/email";

const schema = z.object({
  email: z.email(),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid email" }, { status: 400 });
  }

  try {
    await addToWaitlist(parsed.data.email);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Waitlist error:", err);
    return NextResponse.json({ success: false, error: "Failed to join waitlist" }, { status: 500 });
  }
}
