"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/common/Button";
import type { ContactFormText } from "@/constants/content/types";
import { whatsappLink } from "@/lib/contact";

export default function ContactForm({ text }: { text: ContactFormText }) {
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const [name, phone, message] = ["name", "phone", "message"].map((key) =>
      String(data.get(key) ?? "").trim(),
    );

    if (!name || !phone || !message) {
      setStatus("error");
      return;
    }

    window.open(
      whatsappLink(`${text.name}: ${name}\n${text.phone}: ${phone}\n\n${message}`),
      "_blank",
      "noopener,noreferrer",
    );
    setStatus("sent");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>{text.name}</span>
        <input name="name" autoComplete="name" />
      </label>
      <label>
        <span>{text.phone}</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        <span>{text.message}</span>
        <textarea name="message" rows={5} />
      </label>
      <Button type="submit">{text.submit}</Button>
      <p aria-live="polite" className="contact-form-status">
        {status === "error" && text.error}
        {status === "sent" && text.sent}
      </p>
    </form>
  );
}
