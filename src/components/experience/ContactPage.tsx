import { ArrowLeft, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { siteLinks } from "../../siteLinks";
import { useExperienceCopy, type Enquiry } from "./content";

// Web3Forms access keys are public form identifiers; this is the site's existing form.
const FORM_ACCESS_KEY = "388fd6bb-0325-469f-a4b3-cccf22e761f3";

interface ProjectEnquiry {
  title: string;
  body: string;
  phone: string;
  subjectLabel: string;
  back: string;
  placeholder: string;
}

type ContactEnquiry = Enquiry | ProjectEnquiry;

function isProjectEnquiry(enquiry: ContactEnquiry): enquiry is ProjectEnquiry {
  return "subjectLabel" in enquiry;
}

async function postEnquiry(data: FormData, enquiry: ContactEnquiry) {
  const subjectFields = isProjectEnquiry(enquiry)
    ? { subject: data.get("subject"), phone: data.get("phone") }
    : { subject: enquiry.subject };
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
        ...subjectFields,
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
  } finally {
    window.clearTimeout(timeout);
  }
}

function EnquiryForm({ enquiry }: { enquiry: ContactEnquiry }) {
  const { contact } = useExperienceCopy();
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
    try {
      await postEnquiry(data, enquiry);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      submitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="form-success" role="status">
        <span className="success-icon">
          <Check size={27} />
        </span>
        <h3>{contact.successTitle}</h3>
        <p>{contact.successBody}</p>
        <button className="underlined-link" onClick={() => setStatus("idle")}>
          {contact.again}
          <ArrowUpRight size={16} />
        </button>
      </div>
    );
  }

  const project = isProjectEnquiry(enquiry) ? enquiry : undefined;
  const sending = status === "sending";
  return (
    <form onSubmit={submit} aria-busy={sending}>
      <p className="form-required">* {contact.required}</p>
      <div className="form-row">
        <label htmlFor="enquiry-name">
          {contact.name} *
          <input
            disabled={sending}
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
            disabled={sending}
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
      <div className={project ? "form-row" : undefined}>
        <label htmlFor="enquiry-company">
          {contact.organization}
          {project && " *"}
          <input
            disabled={sending}
            id="enquiry-company"
            name="company"
            required={!!project}
            autoComplete="organization"
            maxLength={200}
            placeholder={contact.organizationPlaceholder}
          />
        </label>
        {project && (
          <label htmlFor="enquiry-phone">
            {project.phone}
            <input
              type="tel"
              disabled={sending}
              id="enquiry-phone"
              name="phone"
              autoComplete="tel"
              maxLength={40}
            />
          </label>
        )}
      </div>
      {project && (
        <label htmlFor="enquiry-subject">
          {project.subjectLabel} *
          <input
            required
            disabled={sending}
            id="enquiry-subject"
            name="subject"
            maxLength={200}
          />
        </label>
      )}
      <label htmlFor="enquiry-message">
        {contact.message} *
        <textarea
          disabled={sending}
          id="enquiry-message"
          name="message"
          required
          maxLength={5000}
          rows={4}
          placeholder={project?.placeholder ?? contact.messagePlaceholder}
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
      <button type="submit" disabled={sending} className="button button-accent">
        {sending ? contact.sending : contact.submit}
        {sending ? (
          <Loader2 size={18} className="loading-spinner" />
        ) : (
          <ArrowUpRight size={18} />
        )}
      </button>
      <p className="form-privacy">
        {contact.privacy}{" "}
        <Link to={project ? siteLinks.twojo.privacy : siteLinks.spufo.privacy}>
          {contact.privacyLink}
        </Link>
      </p>
    </form>
  );
}

export default function ContactPage({
  enquiry,
  embedded = false,
}: {
  enquiry: ContactEnquiry;
  embedded?: boolean;
}) {
  const project = isProjectEnquiry(enquiry) ? enquiry : undefined;
  const Heading = embedded ? "h2" : "h1";
  const FormHeading = embedded ? "h3" : "h2";
  const { contact } = useExperienceCopy();
  return (
    <section
      className="contact-page section-wrap"
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <div className="contact-page-copy">
        {!embedded && (
          <Link
            className="back-link"
            to={project ? siteLinks.twojo.home : siteLinks.spufo.home}
          >
            <ArrowLeft size={16} />
            {project?.back ?? contact.back}
          </Link>
        )}
        <Heading id="contact-title">
          {enquiry.title}
          <span className="period">.</span>
        </Heading>
        <p>{enquiry.body}</p>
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
        <FormHeading>{contact.formTitle}</FormHeading>
        <EnquiryForm enquiry={enquiry} />
      </div>
    </section>
  );
}
