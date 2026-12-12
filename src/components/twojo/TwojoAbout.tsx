import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { SwissFlag } from "../experience/Brand";
import { useTwojoCopy } from "./content";

const members = [
  {
    name: "Festim Jetishi",
    role: "engineer",
    education: "FHNW Windisch/Brugg",
    email: "festim.jetishi@twojo.ch",
    linkedin: "https://www.linkedin.com/in/festim-jetishi-b8ba82334/",
  },
  {
    name: "Josip Corkovic",
    role: "security",
    education: "HSLU Rotkreuz",
    email: "josip.corkovic@twojo.ch",
    linkedin: "https://www.linkedin.com/company/twojo/",
  },
  {
    name: "Jordan Suter",
    role: "engineer",
    education: "HSLU Rotkreuz",
    email: "jordan.suter@twojo.ch",
    linkedin: "https://www.linkedin.com/in/jordan-suter/",
  },
] as const;

export default function TwojoAbout() {
  const { team, hero } = useTwojoCopy();
  return (
    <>
      <section
        className="studio-intro section-wrap"
        aria-labelledby="team-heading"
      >
        <div>
          <p className="eyebrow">
            <SwissFlag />
            {hero.place}
          </p>
          <h1 className="studio-title" id="team-heading">
            {team.title}
          </h1>
          <p className="hero-description">{team.description}</p>
          <Link className="button button-accent" to="/twojo/contact">
            {team.contact}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="studio-photo">
          <img
            src="/assets/images/team.jpg"
            alt={team.teamAlt}
            width="1024"
            height="683"
          />
        </div>
      </section>
      <section className="studio-band" aria-labelledby="people-heading">
        <div className="section-wrap">
          <h2 id="people-heading" className="eyebrow section-label">
            {team.members}
          </h2>
          <ul className="studio-columns">
            {members.map(({ name, email, role, education, linkedin }) => (
              <li key={email}>
                <h3>{name}</h3>
                <p>
                  {team[role]}
                  <br />
                  {education}
                </p>
                <div className="member-links">
                  <a
                    href={`mailto:${email}`}
                    aria-label={email}
                    className="circle-button"
                  >
                    <Mail size={19} />
                  </a>
                  <a
                    href={linkedin}
                    aria-label={`LinkedIn – ${name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="circle-button"
                  >
                    <Linkedin size={18} />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
