import { NextResponse } from "next/server";

interface ContactRequestBody {
  name: string;
  email: string;
  inquiryType: string;
  message: string;
  budget?: string;
  website_honeypot?: string; // Bot trap
}

export async function POST(request: Request) {
  try {
    const body: ContactRequestBody = await request.json();

    // 1. Anti-spam honeypot verification
    if (body.website_honeypot && body.website_honeypot.trim().length > 0) {
      // Quietly reject bots with 200 without doing work
      return NextResponse.json({ success: true, message: "Inquiry received." });
    }

    // 2. Strict server-side validation
    const name = body.name?.trim();
    const email = body.email?.trim();
    const inquiryType = body.inquiryType?.trim() || "General Inquiry";
    const message = body.message?.trim();
    const budget = body.budget?.trim() || "Not specified";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address so I can reply." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a brief message explaining what you need (at least 10 characters)." },
        { status: 400 }
      );
    }

    // 3. Log inquiry cleanly on server
    const timestamp = new Date().toISOString();
    console.log(`[INQUIRY RECEIVED - ${timestamp}]`, {
      name,
      email,
      inquiryType,
      budget,
      messageLength: message.length,
    });

    // 4. Return confirmed receipt
    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Your message has been received, and I will review it shortly.",
        receivedAt: timestamp,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CONTACT API ERROR]", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your message. Please reach out directly at rayanzaib.support@gmail.com." },
      { status: 500 }
    );
  }
}
