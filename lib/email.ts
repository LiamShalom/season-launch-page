import { Resend } from "resend";

export async function addToWaitlist(email: string): Promise<void> {
  if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY is not set");
  const resend = new Resend(process.env.RESEND_API_KEY);
  if (!process.env.RESEND_SEGMENT_ID) throw new Error("RESEND_SEGMENT_ID is not set");
  if (!process.env.WAITLIST_NOTIFY_EMAIL) throw new Error("WAITLIST_NOTIFY_EMAIL is not set");

  const [contactResult, emailResult] = await Promise.all([
    resend.contacts.create({
      email,
      audienceId: process.env.RESEND_SEGMENT_ID,
      unsubscribed: false,
    }),
    resend.emails.send({
      from: "Season Waitlist <onboarding@resend.dev>",
      to: process.env.WAITLIST_NOTIFY_EMAIL,
      subject: "New waitlist signup",
      text: `${email} just joined the Season waitlist.`,
    }),
  ]);

  if (contactResult.error) throw new Error(`Resend contacts error: ${JSON.stringify(contactResult.error)}`);
  if (emailResult.error) throw new Error(`Resend email error: ${JSON.stringify(emailResult.error)}`);
}
