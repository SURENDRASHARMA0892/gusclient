"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { gymConfig, getWhatsAppUrl } from "@/config/gym";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";

type FormState = {
  name: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = { name: "", phone: "", message: "" };

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10) {
    errors.phone = "Enter a valid phone number (at least 10 digits).";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const { contact } = gymConfig;
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    setSubmitError("");
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as {
        errors?: FormErrors;
        error?: string;
      } | null;

      if (!res.ok) {
        if (data?.errors) setErrors(data.errors);
        setSubmitError(data?.error ?? "Could not send your message.");
        return;
      }

      const text = `Hi ${gymConfig.name}!\nName: ${values.name}\nPhone: ${values.phone}\nMessage: ${values.message}`;
      window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
      setSubmitted(true);
      setValues(initial);
    } catch {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setSubmitError("");
    setErrors({});
  };

  return (
    <section id="contact" className="section-pad py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-4 font-display text-xs tracking-wideish text-lime">
            CONTACT
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.05] tracking-tighterest text-fog">
            GET IN{" "}
            <span className="text-lime">TOUCH.</span>
          </h2>
        </Reveal>

        <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex h-full flex-col">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone className="mt-1 shrink-0 text-lime" size={20} aria-hidden />
                <div>
                  <p className="font-display text-xs tracking-wideish text-fog-muted">
                    PHONE
                  </p>
                  <a
                    href={`tel:${contact.phoneRaw}`}
                    className="mt-1 inline-flex min-h-11 items-center text-fog transition-colors hover:text-lime"
                  >
                    {contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MessageCircle
                  className="mt-1 shrink-0 text-lime"
                  size={20}
                  aria-hidden
                />
                <div>
                  <p className="font-display text-xs tracking-wideish text-fog-muted">
                    WHATSAPP
                  </p>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex min-h-11 items-center text-fog transition-colors hover:text-lime"
                  >
                    {contact.whatsapp}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-1 shrink-0 text-lime" size={20} aria-hidden />
                <div>
                  <p className="font-display text-xs tracking-wideish text-fog-muted">
                    ADDRESS
                  </p>
                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-fog transition-colors hover:text-lime"
                  >
                    {contact.address}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 shrink-0 text-lime" size={20} aria-hidden />
                <div>
                  <p className="font-display text-xs tracking-wideish text-fog-muted">
                    HOURS
                  </p>
                  <p className="mt-1 text-fog">{contact.hours.weekdays}</p>
                  <p className="text-fog-soft/90">{contact.hours.weekends}</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 flex min-h-[240px] flex-1 flex-col overflow-hidden border border-line bg-ink-muted">
              <iframe
                title={`Map — ${contact.address}`}
                src={contact.mapsEmbedUrl}
                className="h-full min-h-[220px] w-full flex-1 border-0 grayscale-[30%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-t border-line bg-ink-soft px-4 py-3 font-display text-[10px] tracking-wideish text-lime transition-colors hover:bg-ink"
              >
                <MapPin size={14} aria-hidden />
                OPEN IN GOOGLE MAPS
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            {submitted ? (
              <div
                className="flex h-full flex-col items-center justify-center border border-lime/30 bg-ink-soft p-8 text-center"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 className="text-lime" size={42} aria-hidden />
                <h3 className="mt-5 font-display text-2xl tracking-wideish text-fog">
                  Message Received
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-fog-muted">
                  Thanks — your enquiry is saved for our team. WhatsApp should
                  have opened so you can continue the chat.
                </p>
                <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
                  <Button href={getWhatsAppUrl()} className="w-full">
                    Open WhatsApp Again
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={resetForm}
                  >
                    Send Another Message
                  </Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="flex h-full flex-col border border-line bg-ink-soft p-6 sm:p-8"
              >
                <h3 className="font-display text-xl tracking-wideish text-fog">
                  Send a Message
                </h3>
                <p className="mt-2 text-sm text-fog-dim">
                  Your message is saved for our team, then WhatsApp opens ready
                  to send.
                </p>

                <div className="mt-8 flex-1 space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="font-display text-xs tracking-wideish text-fog-muted"
                    >
                      NAME
                    </label>
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, name: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-fog outline-none transition-colors focus:border-lime"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="font-display text-xs tracking-wideish text-fog-muted"
                    >
                      PHONE
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, phone: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className="mt-2 w-full border border-line-strong bg-ink px-4 py-3 text-fog outline-none transition-colors focus:border-lime"
                      placeholder="+91 84400 71458"
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="font-display text-xs tracking-wideish text-fog-muted"
                    >
                      MESSAGE
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) =>
                        setValues((v) => ({ ...v, message: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      className="mt-2 w-full resize-y border border-line-strong bg-ink px-4 py-3 text-fog outline-none transition-colors focus:border-lime"
                      placeholder="Tell us what you're looking for..."
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Sending…" : "Send via WhatsApp"}
                  </Button>
                  {submitError && (
                    <p className="mt-4 text-center text-sm text-red-400" role="alert">
                      {submitError}
                    </p>
                  )}
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
