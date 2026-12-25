import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  botcheck?: string;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Format data tidak valid." },
      { status: 400 }
    );
  }

  // Silent honeypot protection against automated spam bots
  if (typeof body.botcheck === "string" && body.botcheck.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Nama harus berisi 2–120 karakter.",
      },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Alamat email tidak valid.",
      },
      { status: 400 }
    );
  }

  if (message.length < 5 || message.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Pesan minimal 5 karakter.",
      },
      { status: 400 }
    );
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "WEB3FORMS_ACCESS_KEY belum diisi di .env.local. Anda tetap bisa mengirim lewat WhatsApp atau aplikasi email.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: topic
          ? `[Portofolio] ${topic}`
          : `[Portofolio] Pesan baru dari ${name}`,
        from_name: `${name} via Portofolio Muh Abrar`,
        name,
        email,
        replyto: email,
        message: topic ? `Topik: ${topic}\n\n${message}` : message,
      }),
    });

    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!res.ok || !data?.success) {
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: data?.message || "Gagal meneruskan pesan ke email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        code: "NETWORK_ERROR",
        error: "Tidak dapat terhubung ke layanan email. Coba lagi sebentar.",
      },
      { status: 502 }
    );
  }
}
