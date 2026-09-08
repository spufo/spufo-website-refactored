import { ArrowLeft, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useExperienceCopy } from "./content";

// Web3Forms access keys are public form identifiers; this is the site's existing form.
const FORM_ACCESS_KEY = "388fd6bb-0325-469f-a4b3-cccf22e761f3";

export default function ContactPage() {
  const { contact } = useExperienceCopy();
  const [params] = useSearchParams();
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const submitting = useRef(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    submitting.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: FORM_ACCESS_KEY,
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          message: data.get("message"),
          subject:
            params.get("interest") === "contactless"
              ? "SPUFO — Contactless capture enquiry"
              : "SPUFO — Website enquiry",
          botcheck: "",
        }),
      });
      const result: unknown = await response.json();
      if (
        !response.ok ||
        typeof result !== "object" ||
        result === null ||
        !("success" in result) ||
        result.success !== true
      )
        throw new Error("Submission rejected");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
    }
  }
  return (
    <section className="contact-page section-wrap">
      <div className="contact-page-copy">
        <Link className="back-link" to="/">
          <ArrowLeft size={16} />
          {contact.back}
        </Link>
        <p className="eyebrow">
          <span className="status-dot" />
          {contact.eyebrow}
        </p>
        <h1>{contact.title}</h1>
        <p>{contact.body}</p>
        <div className="contact-address">
          <div>
            <span className="eyebrow">{contact.emailLabel}</span>
            <a href="mailto:contact@spufo.ch">
              contact@spufo.ch
              <ArrowUpRight size={19} />
            </a>
          </div>
          <div>
            <span className="eyebrow">{contact.locationLabel}</span>
            <p>
              Twojo Software GmbH
              <br />
              Suurstoffi 1, 6343 {contact.location}
            </p>
          </div>
        </div>
      </div>
      <div className="contact-form-card">
        <h2>{contact.formTitle}</h2>
        {status === "success" ? (
          <div className="form-success" role="status">
            <span className="success-icon">
              <Check size={27} />
            </span>
            <h3>{contact.successTitle}</h3>
            <p>{contact.successBody}</p>
            <button
              className="underlined-link"
              onClick={() => setStatus("idle")}
            >
              {contact.again}
              <ArrowUpRight size={16} />
            </button>
          </div>
        ) : (
          <form onSubmit={submit} aria-busy={status === "sending"}>
            <p className="form-required">* {contact.required}</p>
            <div className="form-row">
              <label htmlFor="enquiry-name">
                {contact.name} *
                <input
                  disabled={status === "sending"}
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={150}
                  placeholder={contact.namePlaceholder}
                />
              </label>
              <label htmlFor="enquiry-email">
                {contact.email} *
                <input
                  disabled={status === "sending"}
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder={contact.emailPlaceholder}
                />
              </label>
            </div>
            <label htmlFor="enquiry-company">
              {contact.organization}
              <input
                disabled={status === "sending"}
                id="enquiry-company"
                name="company"
                autoComplete="organization"
                maxLength={200}
                placeholder={contact.organizationPlaceholder}
              />
            </label>
            <label htmlFor="enquiry-message">
              {contact.message} *
              <textarea
                disabled={status === "sending"}
                id="enquiry-message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                placeholder={contact.messagePlaceholder}
              />
            </label>
            <div className="form-honeypot" aria-hidden="true">
              <label>
                Leave blank
                <input name="botcheck" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {status === "error" && (
              <p className="form-error" role="alert">
                {contact.error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="button button-orange"
            >
              {status === "sending" ? contact.sending : contact.submit}
              {status === "sending" ? (
                <Loader2 size={18} className="loading-spinner" />
              ) : (
                <ArrowUpRight size={18} />
              )}
            </button>
            <p className="form-privacy">
              {contact.privacy} <Link to="/privacy">{contact.privacyLink}</Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
