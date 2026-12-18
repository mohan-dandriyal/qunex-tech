"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { LuArrowUpRight } from "react-icons/lu";
import { formatCopy } from "@/components/common/copy";
import type { FormKind, Forms, SiteLink } from "@/types/template.type";

type Props = { mode: FormKind; copy: Forms; services: SiteLink[]; email: string; roles?: string[]; role?: string };

/**
 * Static-site form: no server or API. On submit it composes an email with the
 * entered details and opens the visitor's mail app addressed to `email`.
 */
export default function Form({ mode, copy, services, email, roles, role }: Props) {
  const [sent, setSent] = useState(false);
  const labels = copy.labels;
  const active = copy[mode];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (fields.get("website")) return; // spam trap
    const names: Record<string, string> = { name: labels.name, email: labels.email, phone: labels.phone, company: labels.company, role: labels.role, kind: labels.kind, resume: labels.resume, service: labels.service, budget: labels.budget, timeline: labels.timeline };
    const lines = Object.entries(names).flatMap(([key, label]) => {
      const value = String(fields.get(key) ?? "").trim();
      return value ? [`${label}: ${value}`] : [];
    });
    const body = `${lines.join("\n")}\n\n${String(fields.get("message") ?? "").trim()}`;
    const subjectFields = {
      subject: active.subject,
      role: String(fields.get("role") ?? ""),
      name: String(fields.get("name") ?? "").trim(),
    };
    const subject = formatCopy(subjectFields.role ? copy.emailSubjectWithRole : copy.emailSubject, subjectFields);
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const select = (name: string, label: string, options: string[], initial = "", wide = false) => (
    <label className={wide ? "qt-form-wide" : undefined}>{label}
      <select name={name} required defaultValue={initial}>
        <option value="" disabled>{labels.select}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );

  return (
    <form onSubmit={submit} className="qt-form mt-20 pt-20">
      <label>{labels.name}<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>{labels.email}<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
      <label><span>{labels.phone} <small>({labels.optional})</small></span><input type="tel" name="phone" autoComplete="tel" maxLength={30} /></label>
      {mode !== "career" && <label><span>{labels.company} <small>({labels.optional})</small></span><input name="company" autoComplete="organization" maxLength={120} /></label>}
      {mode === "career" && <>
        {roles ? select("role", labels.role, roles, role) : select("kind", labels.kind, copy.career.options)}
        <label className="qt-form-wide">{labels.resume}<input type="url" name="resume" required maxLength={500} placeholder={copy.career.resumePlaceholder} /></label>
      </>}
      {mode === "quote" && <>
        {select("service", labels.service, services.map((service) => service.label))}
        {select("budget", labels.budget, copy.quote.budgets)}
        {select("timeline", labels.timeline, copy.quote.timelines, "", true)}
      </>}
      <label className="qt-form-wide">{labels.message}<textarea name="message" required maxLength={3000} rows={5} placeholder={active.message} /></label>
      <label className="qt-form-trap" aria-hidden="true">{labels.honeypot}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="qt-form-actions qt-form-wide">
        <button type="submit" className="qt-btn">{active.button}<LuArrowUpRight aria-hidden /></button>
        <Link href={copy.privacyHref}>{labels.privacy}</Link>
      </div>
      <p aria-live="polite" className="qt-form-wide qt-form-feedback" data-state={sent ? "sent" : "idle"}>
        {sent && <>{labels.success} <a href={`mailto:${email}`}>{email}</a>.</>}
      </p>
    </form>
  );
}
