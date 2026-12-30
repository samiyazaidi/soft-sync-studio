import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { emailAddress, emailHref, phoneHref } from "../../data/links";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

type Mode = "message" | "meeting";
type FieldName = "from_name" | "from_email" | "phone" | "subject" | "message" | "time_1" | "time_2" | "time_3";
type Errors = Partial<Record<FieldName, string>>;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "success"; text: string }
  | { kind: "error"; text: ReactNode };

// High-contrast colours for the dark card (kept explicit so text is always readable).
const fieldBase =
  "min-w-0 w-full rounded-lg border bg-white/[0.07] px-3 py-2.5 text-[12px] text-[#f3f6fa] placeholder:text-[#b9c6d6] transition focus:bg-white/[0.11] focus:outline-2 focus:outline-offset-2 focus:outline-[#9fb9d3] [color-scheme:dark]";
const fieldOk = "border-white/25 focus:border-[#9fb9d3]";
const fieldBad = "border-[#ff9e8f] focus:border-[#ff9e8f]";
const ERROR_TEXT = "text-[#ffb4a8]";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Current local time as a value for <input type="datetime-local" min>. */
function nowForInput() {
  const now = new Date();
  now.setSeconds(0, 0);
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

/** The studio works in India Standard Time; every requested slot is converted to it. */
const STUDIO_TIME_ZONE = "Asia/Kolkata";
const VISITOR_TIME_ZONE = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
})();

/** Formats a moment in a given time zone, e.g. "Tue, 5 Jan 2027, 3:00 pm GMT+1". */
function formatInZone(date: Date, timeZone: string, withZone = true) {
  return date.toLocaleString("en-IN", {
    timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    ...(withZone ? { timeZoneName: "short" } : {}),
  });
}

/** Short label for a zone, e.g. "GMT+1" or "IST". */
function zoneLabel(timeZone: string) {
  const part = new Intl.DateTimeFormat("en-IN", { timeZone, timeZoneName: "short" })
    .formatToParts(new Date())
    .find((p) => p.type === "timeZoneName");
  return part?.value ?? timeZone;
}

/** True when the visitor's clock differs from IST (checked now and six months out, for daylight saving). */
const VISITOR_OUTSIDE_IST = (() => {
  const sameClock = (date: Date) =>
    formatInZone(date, VISITOR_TIME_ZONE, false) === formatInZone(date, STUDIO_TIME_ZONE, false);
  const now = new Date();
  return !(sameClock(now) && sameClock(new Date(now.getTime() + 182 * 864e5)));
})();

/** The value of a datetime-local input is the visitor's own wall-clock time. */
function toIst(value: string) {
  return formatInZone(new Date(value), STUDIO_TIME_ZONE, false) + " IST";
}

/** Turns any sending failure into a plain-language message. Raw errors only go to the console. */
function friendlySendError(error: unknown): ReactNode {
  const status = typeof error === "object" && error && "status" in error ? Number((error as { status: unknown }).status) : 0;
  if (typeof navigator !== "undefined" && !navigator.onLine) {
    return "You seem to be offline. Check your internet connection and try again.";
  }
  if (status === 429) {
    return "Too many messages in a short time. Please wait a minute and try again.";
  }
  return (
    <>
      Sorry, your message couldn’t be sent right now. Please try again, or reach us directly at{" "}
      <a className="underline underline-offset-2" href={emailHref}>{emailAddress}</a> or{" "}
      <a className="underline underline-offset-2" href={phoneHref}>give us a call</a>.
    </>
  );
}

function Field({
  id,
  label,
  error,
  icon,
  children,
  visibleLabel = false,
}: {
  id: string;
  label: string;
  error?: string;
  icon?: ReactNode;
  children: ReactNode;
  visibleLabel?: boolean;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={visibleLabel ? "mb-1 block text-[10.5px] font-medium text-[#dfe7f0]" : "sr-only"}>
        {label}
      </label>
      <div className="relative">
        {icon && (
          <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#b9c6d6]">
            {icon}
          </span>
        )}
        {children}
      </div>
      {error && (
        <p id={`${id}-error`} className={`mt-1 text-[10.5px] leading-snug ${ERROR_TEXT}`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [mode, setMode] = useState<Mode>("message");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const minTime = useMemo(nowForInput, []);
  const [times, setTimes] = useState<Record<string, string>>({});

  const inputProps = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    onInput: () => errors[name] && setErrors((current) => ({ ...current, [name]: undefined })),
  });
  const cls = (name: FieldName, extra = "") => `${fieldBase} ${errors[name] ? fieldBad : fieldOk} ${extra}`;

  function validate(data: Record<string, string>): Errors {
    const next: Errors = {};
    if (data.from_name.length < 2) next.from_name = "Please enter your name.";
    if (!data.from_email) next.from_email = "Please enter your email address.";
    else if (!EMAIL_RE.test(data.from_email)) next.from_email = "That email doesn’t look right. Please check it.";
    const digits = data.phone.replace(/\D/g, "");
    if (!data.phone) next.phone = "Please enter your phone number.";
    else if (digits.length < 7 || digits.length > 15 || /[^\d\s()+.-]/.test(data.phone))
      next.phone = "Please enter a valid phone number, with country code.";

    if (mode === "message") {
      if (!data.subject) next.subject = "Tell us briefly what you need.";
      if (data.message.length < 10) next.message = "Please add a few more details (at least 10 characters).";
    } else {
      const now = Date.now();
      (["time_1", "time_2", "time_3"] as const).forEach((key, index) => {
        const value = data[key];
        if (!value) {
          if (index === 0) next[key] = "Please choose at least one date and time.";
          return;
        }
        if (Number.isNaN(new Date(value).getTime())) next[key] = "Please pick a valid date and time.";
        else if (new Date(value).getTime() < now) next[key] = "This time has already passed. Please pick a future time.";
      });
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;

    const form = event.currentTarget;
    const raw = new FormData(form);
    const get = (key: string) => String(raw.get(key) ?? "").trim();
    const data: Record<string, string> = {
      from_name: get("from_name"),
      from_email: get("from_email"),
      phone: get("phone"),
      subject: get("subject"),
      message: get("message"),
      time_1: get("time_1"),
      time_2: get("time_2"),
      time_3: get("time_3"),
    };

    // Spam trap: real people never see or fill this field. Bots get a fake success.
    if (get("company_website")) {
      form.reset();
      setStatus({ kind: "success", text: "Thank you! Your message is on its way." });
      return;
    }

    const found = validate(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      setStatus({ kind: "error", text: "Please fix the highlighted fields." });
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!isConfigured) {
      setStatus({
        kind: "error",
        text: (
          <>
            Our form is taking a short break. Please email us at{" "}
            <a className="underline underline-offset-2" href={emailHref}>{emailAddress}</a> or{" "}
            <a className="underline underline-offset-2" href={phoneHref}>give us a call</a>, and we’ll get back to you soon.
          </>
        ),
      });
      return;
    }

    const phone = data.phone.startsWith("+") ? data.phone : `+${data.phone}`;
    const chosen = [data.time_1, data.time_2, data.time_3].filter(Boolean);
    // You always receive IST first; the visitor's own time is kept alongside when it differs.
    const slots = chosen.map((value) =>
      VISITOR_OUTSIDE_IST
        ? `${toIst(value)}  (client's time: ${formatInZone(new Date(value), VISITOR_TIME_ZONE)})`
        : toIst(value),
    );
    const zoneNote = VISITOR_OUTSIDE_IST
      ? `Converted to IST. Client is in ${VISITOR_TIME_ZONE} (${zoneLabel(VISITOR_TIME_ZONE)}).`
      : "Client is in India (IST).";

    // Meeting requests reuse the same template fields (subject + message), so the
    // existing EmailJS template works for both without changes.
    const params =
      mode === "message"
        ? { request_type: "Message", from_name: data.from_name, from_email: data.from_email, phone, subject: data.subject, message: data.message }
        : {
            request_type: "Meeting request",
            from_name: data.from_name,
            from_email: data.from_email,
            phone,
            subject: "Meeting request",
            message: `Preferred meeting times:\n${slots.map((slot, i) => `${i + 1}. ${slot}`).join("\n")}\n\n${zoneNote}`,
            preferred_time_1: slots[0] ?? "",
            preferred_time_2: slots[1] ?? "",
            preferred_time_3: slots[2] ?? "",
            time_zone: VISITOR_TIME_ZONE,
          };

    setStatus({ kind: "sending" });
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
      form.reset();
      setTimes({});
      setStatus({
        kind: "success",
        text:
          mode === "message"
            ? "Thank you! Your message is on its way. We’ll reply within one working day."
            : "Thank you! We’ve got your preferred times and will confirm your meeting by email or phone.",
      });
    } catch (error) {
      console.error("Contact form could not send:", error);
      setStatus({ kind: "error", text: friendlySendError(error) });
    }
  }

  function switchMode(next: Mode) {
    if (next === mode) return;
    setMode(next);
    setErrors({});
    setStatus({ kind: "idle" });
  }

  const tab = (value: Mode, label: string, short: string, icon: ReactNode) => (
    <button
      type="button"
      aria-pressed={mode === value}
      onClick={() => switchMode(value)}
      className={`flex min-h-9 flex-1 items-center justify-center gap-2 rounded-full px-3 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9fb9d3] ${
        mode === value ? "bg-[#f3f6fa] text-dark-primary shadow-sm" : "text-[#dfe7f0] hover:bg-white/10"
      }`}
    >
      {icon}
      <span className="hidden min-[400px]:inline">{label}</span>
      <span className="min-[400px]:hidden">{short}</span>
    </button>
  );

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="relative mt-4 space-y-2.5">
      <div role="group" aria-label="How would you like to get in touch?" className="flex gap-1 rounded-full border border-white/20 bg-white/[0.06] p-1">
        {tab("message", "Send a message", "Message", <MessageSquareText aria-hidden size={13} />)}
        {tab("meeting", "Schedule a meeting", "Book a meeting", <CalendarClock aria-hidden size={13} />)}
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <Field id="contact-from_name" label="Your name" error={errors.from_name} icon={<UserRound size={14} />}>
          <input {...inputProps("from_name")} autoComplete="name" maxLength={120} className={cls("from_name", "pl-8")} placeholder="Your name" />
        </Field>
        <Field id="contact-from_email" label="Your email" error={errors.from_email} icon={<Mail size={14} />}>
          <input {...inputProps("from_email")} type="email" autoComplete="email" maxLength={254} className={cls("from_email", "pl-8")} placeholder="Your email" />
        </Field>
      </div>

      <Field id="contact-phone" label="Your phone number" error={errors.phone} icon={<Phone size={14} />}>
        <input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" maxLength={25} className={cls("phone", "pl-8")} placeholder="Phone number (with country code)" />
      </Field>

      {mode === "message" ? (
        <>
          <Field id="contact-subject" label="Subject" error={errors.subject} icon={<MessageSquareText size={14} />}>
            <input {...inputProps("subject")} maxLength={180} className={cls("subject", "pl-8")} placeholder="What do you need? (website, app, SEO…)" />
          </Field>
          <Field id="contact-message" label="Message" error={errors.message}>
            <textarea {...inputProps("message")} maxLength={5000} rows={3} className={cls("message", "resize-y")} placeholder="Tell us about your business and what you need…" />
          </Field>
        </>
      ) : (
        <fieldset className="space-y-2 rounded-xl border border-white/15 bg-white/[0.03] p-3">
          <legend className="px-1 text-[11px] font-semibold text-[#f3f6fa]">Your preferred times</legend>
          <p className="text-[10.5px] leading-relaxed text-[#dfe7f0]">
            Pick up to three dates and times that suit you. We’ll confirm one by email or phone.
          </p>
          <p className="flex items-start gap-1.5 text-[10.5px] leading-relaxed text-[#dfe7f0]">
            <Globe2 aria-hidden size={12} className="mt-[2px] shrink-0 text-[#b9c6d6]" />
            <span>
              Times are in <strong className="font-semibold text-[#f3f6fa]">your time zone</strong> ({zoneLabel(VISITOR_TIME_ZONE)}
              {VISITOR_TIME_ZONE !== "UTC" && `, ${VISITOR_TIME_ZONE.replace("Calcutta", "Kolkata").replace(/_/g, " ")}`}).
              {VISITOR_OUTSIDE_IST && " We’re based in India and will convert them for you."}
            </span>
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {(["time_1", "time_2", "time_3"] as const).map((key, index) => (
              <div key={key} className="min-w-0">
                <Field id={`contact-${key}`} label={index === 0 ? "Option 1" : `Option ${index + 1} (optional)`} error={errors[key]} visibleLabel>
                  <input
                    {...inputProps(key)}
                    type="datetime-local"
                    min={minTime}
                    className={cls(key)}
                    onChange={(event) => setTimes((current) => ({ ...current, [key]: event.target.value }))}
                  />
                </Field>
                {VISITOR_OUTSIDE_IST && times[key] && !errors[key] && !Number.isNaN(new Date(times[key]).getTime()) && (
                  <p className="mt-1 text-[10px] leading-snug text-[#b9c6d6]">That’s {toIst(times[key])} for us.</p>
                )}
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {/* Hidden from people and screen readers; only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company_website">Leave this field empty</label>
        <input id="contact-company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-[10px] leading-relaxed text-[#c9d4e1]">
        We only use these details to reply to you{mode === "meeting" ? ", and your time zone to schedule the call" : ""}. No marketing, no sharing.{" "}
        <Link to="/privacy" className="font-semibold text-[#f3f6fa] underline underline-offset-2 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9fb9d3]">
          Privacy notice
        </Link>
      </p>

      <div className="flex flex-wrap items-center gap-3 pt-0.5">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex min-h-10 items-center gap-3 rounded-full bg-[#f3f6fa] px-5 py-2 text-[11.5px] font-semibold text-dark-primary shadow-sm transition hover:-translate-y-0.5 hover:bg-white disabled:cursor-wait disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9fb9d3]"
        >
          {status.kind === "sending" ? "Sending…" : mode === "message" ? "Send message" : "Request meeting"}
          {mode === "message" ? <Send size={13} /> : <CalendarClock size={13} />}
        </button>
      </div>

      <div role="status" aria-live="polite">
        {status.kind === "success" && (
          <p className="flex items-start gap-2 rounded-lg border border-[#9be3b4]/40 bg-[#9be3b4]/10 px-3 py-2 text-[11px] leading-relaxed text-[#c8f2d6]">
            <CheckCircle2 aria-hidden size={14} className="mt-[1px] shrink-0" />
            {status.text}
          </p>
        )}
        {status.kind === "error" && (
          <p className={`flex items-start gap-2 rounded-lg border border-[#ff9e8f]/40 bg-[#ff9e8f]/10 px-3 py-2 text-[11px] leading-relaxed ${ERROR_TEXT}`}>
            <AlertCircle aria-hidden size={14} className="mt-[1px] shrink-0" />
            <span>{status.text}</span>
          </p>
        )}
      </div>
    </form>
  );
}
