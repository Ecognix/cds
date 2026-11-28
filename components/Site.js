import Link from "next/link";
import { Arrow } from "./Icons";
import { instagramUrl, mapQuery, studioAddress, whatsappDisplay, whatsappLink } from "../lib/contact";
import Brand from "./Brand";

export function Action({ href, children, light = false }) {
  return (
    <Link href={href} className={`action ${light ? "action-light" : ""}`}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function SectionHead({ eyebrow, title, text, action }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      <div className="section-aside">
        {text && <p>{text}</p>}
        {action}
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`Architectural & exterior design for ${project.title}`}
          loading="lazy"
        />
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="image-arrow">
          <Arrow />
        </span>
      </div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>PORTFOLIO STUDY</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.location}</p>
      <span className="project-link">
        Explore this landmark <Arrow />
      </span>
    </Link>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <p className="eyebrow">
          <span />
          GROUNDED IN AMBITION
        </p>
        <div className="cta-row">
          <h2>
            Let&apos;s build your<br />
            <em>architectural vision.</em>
          </h2>
          <Action href="/contact" light>
            COMMISSION A PROJECT
          </Action>
        </div>
        <p className="cta-foot">FROM GROUNDBREAKING ARCHITECTURE AND EXTERIORS TO BESPOKE LIVING SPACES.</p>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsapp = whatsappLink("Hello Creative Design Studios, I would like to discuss an architectural, exterior or interior project.");
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <Brand footer light />
            <p>
              Integrated architectural master planning, contemporary exterior facades, and turnkey interior environments engineered for longevity and bold distinction.
            </p>
            <span className="footer-tagline">ARCHITECTURE · EXTERIORS · INTERIORS · GUWAHATI</span>
          </div>
          <div className="footer-links">
            <div>
              <small>DISCIPLINES</small>
              <Link href="/studio">The studio</Link>
              <Link href="/projects">Selected projects</Link>
              <Link href="/services">Our services</Link>
              <Link href="/contact">Start a commission</Link>
            </div>
            <div>
              <small>DIRECT INQUIRY</small>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {whatsappDisplay}
                </a>
              )}
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram: @creativedesignstudios
              </a>
              <Link href="/contact">Schedule a consultation</Link>
            </div>
            <div>
              <small>HEADQUARTERS</small>
              <a
                className="footer-address"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {studioAddress}
              </a>
              <Link href="/contact">View map & coordinates</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CREATIVE DESIGN STUDIOS (CDS). ALL RIGHTS RESERVED.</span>
          <span>DISPUR · GUWAHATI · PAN-INDIA EXECUTION.</span>
        </div>
      </div>
    </footer>
  );
}
