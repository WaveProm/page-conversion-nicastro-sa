import { getMaxAge } from "next/dist/server/image-optimizer";
import { cookies } from "next/headers";
import nodemailer from "nodemailer";
import * as yup from "yup";

const serverSchema = yup.object({
  fields: yup
    .object({
      name: yup.string().trim().min(2).max(100).required(),
      email: yup.string().trim().email().required(),
      phone: yup
        .string()
        .trim()
        .matches(/^[\d+\s().-]{6,20}$/)
        .required(),
      text: yup.string().trim().max(2000).notRequired(),
    })
    .required(),
  data: yup.object().default({}),
});

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
function nl2br(str = "") {
  return String(str).replace(/\n/g, "<br/>");
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { fields, data } = await serverSchema.validate(body, {
      abortEarly: false,
    });

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const to = process.env.FORM_TO;
    const subject = "🟢 Nouveau prosepect via formulaire";
    const text = `Félicitations ! Quelqu’un a rempli votre formulaire.

Nom: ${fields.name}
Email: ${fields.email}
Téléphone: ${fields.phone}
`;

    const html = `
      <div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;line-height:1.5">
        <h2 style="margin:0 0 8px">Félicitations ! Quelqu’un a rempli votre formulaire.</h2>
        <hr style="margin:16px 0;border:none;border-top:1px solid #eee"/>
        <p><strong>Nom:</strong> ${escapeHtml(fields.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(fields.email)}</p>
        <p><strong>Téléphone:</strong> ${escapeHtml(fields.phone)}</p>
        <p><strong>Message:</strong><br/>${nl2br(escapeHtml(fields.text))}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"WaveProm" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
      replyTo: fields.email,
    });

    const store = await cookies();
    if (fields.text) {
      store.set("flash_message", fields.text, {
        path: "/",
        maxAge: 5,
        secure: true,
        sameSite: "lax",
      });
    }

    return Response.json({ ok: true });
  } catch (err) {
    if (err?.name === "ValidationError") {
      const details = {};
      err.inner?.forEach((e) => {
        if (e.path) details[e.path] = e.message;
      });
      return Response.json(
        { error: "Invalid payload", details },
        { status: 400 }
      );
    }
    console.error("send-email error:", err);
    return Response.json({ error: "Mail send failed" }, { status: 500 });
  }
}
