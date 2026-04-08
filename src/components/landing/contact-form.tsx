"use client";

import { useState, useTransition } from "react";
import { submitContactForm } from "@/actions/contact";

type FormState = {
  status: "idle" | "pending" | "success" | "error";
  message: string;
};

export const ContactForm = () => {
  const [state, setState] = useState<FormState>({
    status: "idle",
    message: "",
  });
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    area: "general",
    message: "",
  });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      area: String(formData.get("area") ?? "general"),
      message: String(formData.get("message") ?? ""),
    };

    setState({ status: "pending", message: "Enviando solicitud..." });

    startTransition(async () => {
      const result = await submitContactForm(payload);

      if (result.ok) {
        setState({
          status: "success",
          message: "Solicitud enviada. Te contactare pronto.",
        });
        setFormValues({
          name: "",
          email: "",
          area: "general",
          message: "",
        });
        return;
      }

      setState({
        status: "error",
        message: result.error ?? "No se pudo enviar la solicitud.",
      });
    });
  };

  const statusStyles =
    state.status === "success"
      ? "border-secondary text-secondary"
      : state.status === "error"
        ? "border-accent text-accent"
        : "border-border text-muted";

  return (
    <form
      action={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:gap-4 sm:rounded-3xl sm:p-6 hover:shadow-lg"
    >
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary transition-colors duration-300">
          Nombre
        </label>
        <input
          name="name"
          required
          value={formValues.name}
          onChange={(event) =>
            setFormValues((prev) => ({ ...prev, name: event.target.value }))
          }
          className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground outline-none transition-all duration-300 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          placeholder="Tu nombre y apellido"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary transition-colors duration-300">
          Correo
        </label>
        <input
          name="email"
          type="email"
          required
          value={formValues.email}
          onChange={(event) =>
            setFormValues((prev) => ({ ...prev, email: event.target.value }))
          }
          className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground outline-none transition-all duration-300 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          placeholder="correo@ejemplo.com"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary transition-colors duration-300">
          Area
        </label>
        <select
          name="area"
          value={formValues.area}
          onChange={(event) =>
            setFormValues((prev) => ({ ...prev, area: event.target.value }))
          }
          className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground outline-none transition-all duration-300 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm focus:border-secondary focus:ring-2 focus:ring-secondary/20"
        >
          <option value="general">Consulta general</option>
          <option value="familia">Derecho de familia</option>
          <option value="animal">Derecho animal</option>
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary transition-colors duration-300">
          Mensaje
        </label>
        <textarea
          name="message"
          required
          rows={4}
          value={formValues.message}
          onChange={(event) =>
            setFormValues((prev) => ({ ...prev, message: event.target.value }))
          }
          className="resize-none rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground outline-none transition-all duration-300 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm sm:rows-5 focus:border-secondary focus:ring-2 focus:ring-secondary/20"
          placeholder="Cuéntame brevemente sobre el caso."
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="mt-1 inline-flex items-center justify-center rounded-lg border border-primary bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 sm:rounded-full sm:px-6 sm:py-3 sm:text-sm hover:shadow-lg hover:shadow-primary/25 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-70 disabled:scale-100"
      >
        {isPending ? "Enviando..." : "Enviar solicitud"}
      </button>
      {state.message ? (
        <div
          className={`transform rounded-lg border px-3 py-2 text-xs transition-all duration-300 sm:rounded-xl sm:px-4 sm:py-3 sm:text-sm ${statusStyles}`}
        >
          {state.message}
        </div>
      ) : null}
    </form>
  );
};
