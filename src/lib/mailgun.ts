import FormData from "form-data";
import Mailgun from "mailgun.js";
import { apiKey, domain, from, to } from "./config";

type MailgunMessage = {
  from: string;
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
};

type SendEmailPayload = Omit<MailgunMessage, "from" | "to"> & {
  to?: string | string[];
};

type MailgunSend = (
  domain: string,
  data: MailgunMessage,
) => Promise<{ id: string; message: string }>;

type EmailField = {
  label: string;
  value: string;
};

type EmailTemplatePayload = {
  title: string;
  subtitle?: string;
  fields: EmailField[];
  message: string;
  footer?: string;
};

export const buildEmailTemplate = ({
  title,
  subtitle,
  fields,
  message,
  footer,
}: EmailTemplatePayload) => {
  const rows = fields
    .map(
      (field) => `
        <tr>
          <td style="padding:6px 0;color:#6b655d;font-size:12px;text-transform:uppercase;letter-spacing:0.2em;">${field.label}</td>
          <td style="padding:6px 0;color:#1b1a18;font-size:14px;font-weight:600;text-align:right;">${field.value}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <div style="background:#f5f2ee;padding:32px;font-family:Arial,Helvetica,sans-serif;color:#1b1a18;">
      <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:24px;padding:28px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
          <div>
            <p style="font-size:12px;letter-spacing:0.3em;text-transform:uppercase;color:#6f6b65;margin:0 0 6px 0;">${title}</p>
            <p style="margin:0;font-size:14px;font-weight:600;color:#1b3b5f;">Estudio Legal Valentina Rojas</p>
          </div>
          <div style="height:44px;width:44px;border-radius:12px;background:#f1f4f7;display:flex;align-items:center;justify-content:center;overflow:hidden;">
            <img src="https://asesoriamanquilef.com/icon-128x128.png" alt="Logo" style="height:36px;width:36px;display:block;" />
          </div>
        </div>
        ${
          subtitle
            ? `<h2 style="font-size:20px;margin:0 0 16px 0;color:#1b3b5f;">${subtitle}</h2>`
            : ""
        }
        <table style="width:100%;border-collapse:collapse;margin-bottom:18px;">${rows}</table>
        <div style="border-radius:16px;background:#f1f4f7;padding:16px;font-size:14px;color:#1b1a18;line-height:1.6;">
          ${message}
        </div>
        ${
          footer
            ? `<p style="margin:18px 0 0 0;font-size:12px;color:#6f6b65;">${footer}</p>`
            : ""
        }
      </div>
    </div>
  `;
};

export const sendMailgunEmail = async (payload: SendEmailPayload) => {
  const recipient = payload.to ?? to;

  if (!apiKey || !domain || !from || !recipient) {
    return { ok: false, error: "Mailgun no configurado." };
  }

  const mailgun = new Mailgun(FormData);
  const client = mailgun.client({ username: "api", key: apiKey });
  const send = client.messages.create.bind(
    client.messages,
  ) as MailgunSend;

  const response = await send(domain, {
    from,
    to: recipient,
    subject: payload.subject,
    text: payload.text,
    html: payload.html,
  });

  return { ok: true, response };
};
