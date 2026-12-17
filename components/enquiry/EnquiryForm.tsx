"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { INTAKE_OPTIONS, QUALIFICATIONS } from "@/lib/content";
import { formatUkDate } from "@/lib/countdown";
import { enquirySchema, fieldErrors, type EnquiryFieldErrors, type EnquiryInput, type EnquiryResponse } from "@/lib/enquiry";
import { msgEnquiry } from "@/lib/messages";
import { whatsappLink } from "@/lib/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CheckIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Segmented } from "@/components/ui/Segmented";
import { inputLight, labelLight } from "@/components/ui/styles";
import { Turnstile, TURNSTILE_SITE_KEY } from "@/components/enquiry/Turnstile";

type Where = "uk" | "abroad";
type Fields = {
  name: string;
  phone: string;
  email: string;
  visaEndDate: string;
  country: string;
  qualification: string;
  ielts: string;
  intake: string;
};

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  visaEndDate: "",
  country: "",
  qualification: "",
  ielts: "",
  intake: "asap",
};

const WHERE_OPTIONS = [
  { value: "uk", label: "I'm in the UK" },
  { value: "abroad", label: "I'm applying from abroad" },
] as const;

type Status = "idle" | "submitting" | "success" | "handoff" | "error";

/** Everything the student typed, as a WhatsApp message for a counsellor. */
function detailsMessage(where: Where, f: Fields): string {
  return msgEnquiry({
    where,
    name: f.name,
    phone: f.phone,
    email: f.email,
    visaEnd: f.visaEndDate ? formatUkDate(f.visaEndDate) : "",
    country: f.country,
    qualification: f.qualification,
    ielts: f.ielts,
    intake: INTAKE_OPTIONS.find((o) => o.value === f.intake)?.label ?? f.intake,
  });
}

export function EnquiryForm({ defaultWhere = "uk" }: { defaultWhere?: Where }) {
  const [where, setWhere] = useState<Where>(defaultWhere);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [website, setWebsite] = useState(""); // honeypot
  const [token, setToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const id = useId();
  const fid = (name: string) => `${id}-${name}`;

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    // Values come from the form as plain strings; the schema checks them.
    const payload = {
      where,
      ...fields,
      sourcePage: window.location.pathname,
      website,
      turnstileToken: token,
    } as EnquiryInput;
    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(fid(first))?.focus();
      return;
    }
    if (TURNSTILE_SITE_KEY && !token) {
      setStatus("error");
      setServerMessage("Please complete the spam check above the button, then try again.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as EnquiryResponse;
      if (res.ok && data.ok) {
        setStatus(data.handoff === "whatsapp" ? "handoff" : "success");
        return;
      }
      if (data.fieldErrors) setErrors(data.fieldErrors);
      setStatus("error");
      setServerMessage(data.message ?? "Something went wrong sending your details.");
    } catch {
      setStatus("error");
      setServerMessage("We couldn't reach our server. Check your connection and try again.");
    } finally {
      // Turnstile tokens are single use.
      setToken("");
      setTurnstileReset((n) => n + 1);
    }
  }

  if (status === "success" || status === "handoff") {
    const firstName = fields.name.trim().split(/\s+/)[0] || "there";
    const handoff = status === "handoff";
    return (
      <div role="status" className="animate-pop flex flex-col items-start gap-3.5 py-3">
        <span className="flex size-16 items-center justify-center rounded-full bg-accent text-on-accent">
          <CheckIcon size={32} />
        </span>
        <h3 className="font-display text-[32px] font-extrabold tracking-[-0.02em]">
          {handoff ? `One last step, ${firstName}` : `Thanks, ${firstName}!`}
        </h3>
        <p className="text-[17px] leading-[1.55] text-body">
          {handoff
            ? "Tap the button below to send your details to a counsellor on WhatsApp. The message is already written for you: just press send."
            : "A counsellor will contact you soon. For a faster reply, message us on WhatsApp."}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <ButtonLink href={whatsappLink(detailsMessage(where, fields))} variant="whatsapp" className="min-h-12 rounded-xl">
            <WhatsAppIcon size={18} />
            {handoff ? "Send my details on WhatsApp" : "Message us on WhatsApp"}
          </ButtonLink>
          <button
            type="button"
            onClick={() => {
              setFields(EMPTY);
              setErrors({});
              setStatus("idle");
            }}
            className="min-h-12 rounded-xl border-[1.5px] border-field bg-white px-[18px] font-medium"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const fieldProps = (key: keyof Fields) => ({
    id: fid(key),
    name: key,
    value: fields[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? fid(`${key}-error`) : undefined,
  });

  const errorText = (key: keyof Fields) =>
    errors[key] ? (
      <p id={fid(`${key}-error`)} className="text-sm font-medium text-error">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4" aria-describedby={fid("privacy")}>
      <Segmented
        label="Where are you now?"
        options={WHERE_OPTIONS}
        value={where}
        onChange={(v) => setWhere(v)}
        tone="light"
      />

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("name")} className={labelLight}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" required onChange={(e) => set("name")(e.target.value)} className={inputLight} />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("phone")} className={labelLight}>
            Phone / WhatsApp <span aria-hidden="true">*</span>
          </label>
          <input
            {...fieldProps("phone")}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            placeholder="+44 7…"
            onChange={(e) => set("phone")(e.target.value)}
            className={inputLight}
          />
          {errorText("phone")}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={fid("email")} className={labelLight}>
          Email (optional)
        </label>
        <input {...fieldProps("email")} type="email" autoComplete="email" onChange={(e) => set("email")(e.target.value)} className={inputLight} />
        {errorText("email")}
      </div>

      {where === "uk" ? (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("visaEndDate")} className={labelLight}>
            Current visa end date
          </label>
          <input {...fieldProps("visaEndDate")} type="date" onChange={(e) => set("visaEndDate")(e.target.value)} className={inputLight} />
          {errorText("visaEndDate")}
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("country")} className={labelLight}>
            Country you live in
          </label>
          <input {...fieldProps("country")} type="text" autoComplete="country-name" onChange={(e) => set("country")(e.target.value)} className={inputLight} />
          {errorText("country")}
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("qualification")} className={labelLight}>
            Highest qualification
          </label>
          <select {...fieldProps("qualification")} onChange={(e) => set("qualification")(e.target.value)} className={inputLight}>
            <option value="">Choose one</option>
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
          {errorText("qualification")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={fid("ielts")} className={labelLight}>
            IELTS score (optional)
          </label>
          <input {...fieldProps("ielts")} type="text" inputMode="decimal" placeholder="e.g. 6.0" onChange={(e) => set("ielts")(e.target.value)} className={inputLight} />
          {errorText("ielts")}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={fid("intake")} className={labelLight}>
          Preferred intake
        </label>
        <select {...fieldProps("intake")} onChange={(e) => set("intake")(e.target.value)} className={inputLight}>
          {INTAKE_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={fid("website")}>Leave this empty</label>
        <input id={fid("website")} name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <Turnstile onToken={setToken} resetKey={turnstileReset} />

      {status === "error" && (
        <div role="alert" className="flex flex-col gap-3 rounded-[14px] bg-tone-urgent-bg p-4 text-tone-urgent-text">
          <p className="font-medium">{serverMessage}</p>
          <ButtonLink href={whatsappLink(detailsMessage(where, fields))} variant="whatsapp" className="min-h-11 self-start rounded-xl">
            <WhatsAppIcon size={18} />
            Send your details on WhatsApp instead
          </ButtonLink>
        </div>
      )}
      {Object.values(errors).some(Boolean) && status !== "error" && (
        <p role="alert" className="font-medium text-error">
          Please check the highlighted fields.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
        className="shine min-h-[58px] rounded-[14px] bg-accent text-lg font-bold text-on-accent disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Start application"}
      </button>
      <p id={fid("privacy")} className="text-[13px] leading-normal text-muted">
        We&apos;ll only use your details to contact you about your application. See our{" "}
        <Link href="/privacy" className="font-medium text-ink underline underline-offset-2">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
