import { useExperienceCopy } from "./content";
import { Reveal } from "./Motion";

export default function Testimonial() {
  const { testimonial: copy } = useExperienceCopy();
  return (
    <section
      className="testimonial-section"
      aria-labelledby="testimonial-author"
    >
      <div className="testimonial-identity">
        <span className="testimonial-eyebrow">{copy.label} / FOR ZÜRICH</span>
        <img
          src="/assets/images/Logo_FOR_RGB.svg"
          alt="Forensisches Institut Zürich"
          width="210"
          height="55"
          loading="lazy"
        />
        <div className="testimonial-author">
          <strong id="testimonial-author">{copy.author}</strong>
          <p>{copy.role}</p>
        </div>
      </div>
      <Reveal>
        <blockquote className="testimonial-quote">
          <span className="testimonial-mark" aria-hidden="true">
            “
          </span>
          <p>{copy.quote}</p>
          <p className="quote-lead">{copy.context}</p>
        </blockquote>
      </Reveal>
    </section>
  );
}
