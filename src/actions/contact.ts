"use server";

import { buildEmailTemplate, sendMailgunEmail } from "@/lib/mailgun";
import { to, toAnimal, toFamily } from "@/lib/config";

type ContactPayload = {
  name: string;
  email: string;
  message: string;
  area?: string;
};

type ContactResult = {
  ok: boolean;
  error?: string;
};

const isValidEmail = (value: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};

export const submitContactForm = async (
  payload: ContactPayload,
): Promise<ContactResult> => {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();
  const rawArea = typeof payload.area === "string" ? payload.area : "general";

  const areaLabels: Record<string, string> = {
    familia: "Derecho de familia",
    animal: "Derecho animal",
    general: "Consulta general",
  };

  const area =
    rawArea in areaLabels ? (rawArea as keyof typeof areaLabels) : "general";

  if (name.length < 2) {
    return { ok: false, error: "Ingresa un nombre valido." };
  }

  if (!isValidEmail(email)) {
    return { ok: false, error: "Ingresa un correo valido." };
  }

  if (message.length < 20) {
    return { ok: false, error: "Describe el caso con mas detalle." };
  }

  const recipientMap: Record<string, string> = {
    familia: toFamily || to,
    animal: toAnimal || to,
    general: to,
  };

  if (!recipientMap[area]) {
    return { ok: false, error: "Mailgun no configurado." };
  }

  const html = buildEmailTemplate({
    title: "Nueva consulta legal",
    subtitle: areaLabels[area],
    fields: [
      { label: "Nombre", value: name },
      { label: "Email", value: email },
      { label: "Area", value: areaLabels[area] },
    ],
    message,
    footer: "Enviado desde el formulario del sitio.",
  });

  const mailResult = await sendMailgunEmail({
    subject: `Nueva consulta legal: ${name} - ${areaLabels[area]}`,
    text: `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`,
    html,
    to: recipientMap[area],
  });

  if (!mailResult.ok) {
    return { ok: false, error: mailResult.error ?? "No se pudo enviar." };
  }

  return { ok: true };
};
