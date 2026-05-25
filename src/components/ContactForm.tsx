"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

type Status = "idle" | "sending" | "success" | "error";
type Fields = "name" | "email" | "message";
type Errors = Partial<Record<Fields, string>>;

function validate(field: Fields, value: string): string | undefined {
  switch (field) {
    case "name":
      if (!value.trim()) return "Name is required.";
      if (value.trim().length < 2) return "Name must be at least 2 characters.";
      break;
    case "email":
      if (!value.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
      break;
    case "message":
      if (!value.trim()) return "Message is required.";
      if (value.trim().length < 10) return "Message must be at least 10 characters.";
      break;
  }
}

function validateAll(form: HTMLFormElement): Errors {
  const errors: Errors = {};
  (["name", "email", "message"] as Fields[]).forEach((field) => {
    const el = form.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement | null;
    const err = validate(field, el?.value ?? "");
    if (err) errors[field] = err;
  });
  return errors;
}

const inputBase =
  "mt-3 w-full border bg-surface-container-lowest px-6 py-3 text-on-surface outline-none transition focus:ring-2 focus:ring-primary/20";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Fields, boolean>>>({});

  function handleBlur(field: Fields) {
    setTouched((t) => ({ ...t, [field]: true }));
    const el = formRef.current?.elements.namedItem(field) as HTMLInputElement | HTMLTextAreaElement | null;
    const err = validate(field, el?.value ?? "");
    setErrors((e) => ({ ...e, [field]: err }));
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;

    const allErrors = validateAll(formRef.current);
    setErrors(allErrors);
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(allErrors).length > 0) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
      setStatus("success");
      formRef.current.reset();
      setErrors({});
      setTouched({});
    } catch {
      setStatus("error");
    }
  }

  function fieldBorder(field: Fields) {
    return touched[field] && errors[field] ? "border-red-500" : "border-primary/20 focus:border-primary";
  }

  const labelClass = "block text-sm font-semibold text-on-surface";
  const fontStyle = { fontFamily: "Lexend, sans-serif" };

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="name" className={labelClass} style={fontStyle}>Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="John Doe"
          onBlur={() => handleBlur("name")}
          className={`${inputBase} rounded-full ${fieldBorder("name")}`}
        />
        {touched.name && errors.name && (
          <p className="mt-1.5 px-2 text-xs text-red-400" style={fontStyle}>{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className={labelClass} style={fontStyle}>Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="john@example.com"
          onBlur={() => handleBlur("email")}
          className={`${inputBase} rounded-full ${fieldBorder("email")}`}
        />
        {touched.email && errors.email && (
          <p className="mt-1.5 px-2 text-xs text-red-400" style={fontStyle}>{errors.email}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass} style={fontStyle}>Message</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Your message here..."
          onBlur={() => handleBlur("message")}
          className={`${inputBase} rounded-[1.5rem] ${fieldBorder("message")}`}
        />
        {touched.message && errors.message && (
          <p className="mt-1.5 px-2 text-xs text-red-400" style={fontStyle}>{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-primary py-4 text-sm font-semibold text-on-primary transition hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed"
        style={fontStyle}
      >
        {status === "sending" ? "Sending…" : "Send Transmission"}
      </button>

      {status === "success" && (
        <p className="text-center text-sm text-green-400" style={fontStyle}>
          Message sent — I&apos;ll get back to you soon.
        </p>
      )}
      {status === "error" && (
        <p className="text-center text-sm text-red-400" style={fontStyle}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
