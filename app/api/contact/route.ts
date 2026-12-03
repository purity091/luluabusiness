import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactType = "quote" | "complaint";

type ContactPayload = {
  type?: ContactType;
  quoteType?: string;
  honeypot?: string;
  data?: Record<string, unknown>;
};

const recentRequests = new Map<string, number>();
const requestWindowMs = 60_000;

function text(value: unknown, maxLength = 1_000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function getClientKey(request: Request) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function cleanOldRequests(now: number) {
  for (const [key, timestamp] of recentRequests) {
    if (now - timestamp > requestWindowMs) recentRequests.delete(key);
  }
}

export async function POST(request: Request) {
  const now = Date.now();
  cleanOldRequests(now);

  const clientKey = getClientKey(request);
  const previousRequest = recentRequests.get(clientKey);
  if (previousRequest && now - previousRequest < requestWindowMs) {
    return NextResponse.json(
      { error: "يرجى الانتظار دقيقة قبل إرسال طلب جديد." },
      { status: 429 },
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "بيانات الطلب غير صالحة." }, { status: 400 });
  }

  if (payload.honeypot) {
    return NextResponse.json({ ok: true, reference: "" });
  }

  const type = payload.type;
  const data = payload.data || {};
  if (type !== "quote" && type !== "complaint") {
    return NextResponse.json({ error: "نوع النموذج غير صالح." }, { status: 400 });
  }

  const name = text(data.companyName || data.name, 160);
  const phone = text(data.phone, 60);
  const email = text(data.email, 160);
  const message = text(data.details || data.message, 4_000);

  if (!name || !phone || !message || (type === "complaint" && !email)) {
    return NextResponse.json(
      { error: "يرجى تعبئة الحقول المطلوبة قبل الإرسال." },
      { status: 400 },
    );
  }
  if (email && !isEmail(email)) {
    return NextResponse.json({ error: "يرجى إدخال بريد إلكتروني صحيح." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "sales@luluabusiness.com";
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Email service is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      { error: "خدمة البريد غير مهيأة حاليًا. يرجى المحاولة لاحقًا." },
      { status: 503 },
    );
  }

  const reference = `${type === "quote" ? "Q" : "C"}-${Date.now().toString(36).toUpperCase()}`;
  const isQuote = type === "quote";
  const subject = `${isQuote ? "طلب تسعيرة جديد" : "شكوى جديدة"} — ${name} — ${reference}`;
  const fields: Array<[string, string]> = isQuote
    ? [
        ["نوع الطلب", text(payload.quoteType, 100)],
        ["المنشأة / العميل", name],
        ["الشخص المسؤول", text(data.contactPerson, 160)],
        ["رقم الجوال", phone],
        ["البريد الإلكتروني", email],
        ["نوع الخدمة", text(data.serviceType, 160)],
        ["مدينة الاستلام", text(data.pickupCity, 120)],
        ["مدينة التسليم", text(data.destinationCity, 120)],
        ["الموعد / وتيرة الشحن", text(data.frequency, 160)],
        ["التفاصيل", message],
      ]
    : [
        ["الاسم / المنشأة", name],
        ["رقم الجوال", phone],
        ["البريد الإلكتروني", email],
        ["رقم الشحنة / البوليصة", text(data.shipmentNumber, 160)],
        ["نوع الشكوى", text(data.category, 160)],
        ["التفاصيل", message],
      ];

  const rows = fields
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><th>${escapeHtml(label)}</th><td>${escapeHtml(value).replaceAll("\n", "<br />")}</td></tr>`)
    .join("");
  const plainText = [
    `المرجع: ${reference}`,
    subject,
    "",
    ...fields.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email || undefined,
      subject,
      text: plainText,
      html: `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8;color:#06243b"><h2>${escapeHtml(subject)}</h2><p><strong>المرجع:</strong> ${reference}</p><table style="width:100%;border-collapse:collapse" border="1" cellpadding="8">${rows}</table></div>`,
    }),
  });

  if (!resendResponse.ok) {
    console.error("Resend failed:", await resendResponse.text());
    return NextResponse.json(
      { error: "تعذر إرسال الرسالة الآن. يرجى المحاولة مرة أخرى." },
      { status: 502 },
    );
  }

  recentRequests.set(clientKey, now);
  return NextResponse.json({ ok: true, reference });
}
