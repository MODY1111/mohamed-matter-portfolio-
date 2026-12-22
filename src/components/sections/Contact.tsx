"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

type Status = "idle" | "sending" | "success" | "error" | "invalid";

const linkedin = profile.socials.find((s) => s.label === "LinkedIn");

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const t = translations[lang];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const val = (n: string) =>
      ((form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
    const name = val("name");
    const email = val("email");
    const message = val("message");

    if (!name || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");
    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
      let ok = false;
      if (accessKey) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: accessKey,
            name,
            email,
            message,
            subject: t.contact.subject(name),
          }),
        });
        const data = await res.json();
        ok = data.success === true;
      } else {
        // No key needed: FormSubmit forwards the message to profile.email.
        const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: t.contact.subject(name),
            _replyto: email,
            _template: "table",
            _captcha: "false",
          }),
        });
        const data = await res.json();
        ok = data.success === true || data.success === "true";
      }
      if (ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      },
      () => {},
    );
  };

  return (
    <div id="contact" className="section-contact flat-spacing">
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-send" />
        {t.contact.tag}
      </div>
      <h4 key={lang} className="s-title letter-space--2 split-text effect-blur-fade" style={{ opacity: 1 }}>
        {t.contact.title}
      </h4>
      <form className="form-contact" id="contactform" onSubmit={handleSubmit} noValidate aria-live="polite">
        {status === "success" && (
          <div className="flat-alert msg-success" style={{ marginBottom: 16 }}>
            {t.contact.success}
          </div>
        )}
        {status === "error" && (
          <div className="flat-alert msg-error" style={{ marginBottom: 16 }}>
            {t.contact.error}{" "}
            <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
          </div>
        )}
        {status === "invalid" && (
          <div className="flat-alert msg-error" style={{ marginBottom: 16 }}>
            {t.contact.invalid}
          </div>
        )}
        <div className="form-content effectFade fadeUp no-div">
          <fieldset className="field-ip">
            <label htmlFor="name" className="visually-hidden">{t.contact.nameLabel}</label>
            <input type="text" name="name" id="name" autoComplete="name" placeholder={t.contact.namePlaceholder} required />
          </fieldset>
          <fieldset className="field-ip">
            <label htmlFor="email" className="visually-hidden">{t.contact.emailLabel}</label>
            <input type="email" name="email" id="email" autoComplete="email" placeholder={t.contact.emailPlaceholder} required />
          </fieldset>
          <fieldset className="field-ip">
            <label htmlFor="message" className="visually-hidden">{t.contact.messageLabel}</label>
            <input type="text" name="message" id="message" placeholder={t.contact.messagePlaceholder} />
          </fieldset>
        </div>
        <div className="form-action effectFade fadeUp no-div">
          <div className="send-wrap">
            <button type="submit" className="tf-btn animate-btn animate-dark" disabled={status === "sending"}>
              <span className="text-body-3">{status === "sending" ? t.contact.sending : t.contact.send}</span>
            </button>
          </div>
          <a
            href={`mailto:${profile.email}`}
            onClick={copyEmail}
            title={profile.email}
            className="text-body-1 link letter-space--2 text-black-72"
          >
            {copied ? t.contact.copied : profile.email}
          </a>
        </div>
      </form>
      <div className="contact-extra effectFade fadeUp no-div">
        <p className="relocation text-body-1 letter-space--05">
          <span className="dot" />
          {t.contact.relocation}
        </p>
        <div className="contact-links">
          <a
            href={linkedin?.href}
            target="_blank"
            rel="noopener noreferrer"
            className="tf-btn animate-btn animate-dark"
          >
            <span className="text-body-3">LinkedIn</span>
          </a>
          <a
            href={profile.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="tf-btn animate-btn animate-dark"
          >
            <span className="text-body-3">Behance</span>
          </a>
          <a href="/Mohamed_Matter_CV.pdf" download className="tf-btn animate-btn animate-dark">
            <span className="text-body-3">{t.sidebar.downloadCv}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
