import Link from "next/link";
import { approach, projects, services } from "../lib/data";
import { Action, Cta, ProjectCard, SectionHead } from "../components/Site";
import { Arrow } from "../components/Icons";
import { rooms } from "../lib/rooms";

const heroSlides = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=85",
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image">
          {heroSlides.map((image, index) => (
            <img
              className={`hero-slide hero-slide-${index + 1}`}
              key={image}
              src={image}
              alt={index === 0 ? "Contemporary architecture and exterior facade by Creative Design Studios" : ""}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ))}
          <div className="hero-overlay" />
        </div>
        <div className="wrap hero-content">
          <p className="eyebrow light">
            <span />
            ARCHITECTURE · EXTERIOR FACADES · INTERIORS
          </p>
          <h1>
            Structures sculpted<br />
            <em>for bold distinction.</em>
          </h1>
          <p className="hero-copy">
            Integrating holistic architectural master planning, contemporary exterior facades, and turnkey interior design under one unified studio.
          </p>
          <div className="hero-actions">
            <Action href="/projects" light>
              Explore our landmarks
            </Action>
            <Link className="hero-secondary" href="/studio">
              The studio story <Arrow />
            </Link>
          </div>
          <div className="hero-bottom">
            <span>CREATIVE DESIGN STUDIOS (CDS)</span>
            <span>
              SCROLL TO EXPLORE <span className="down-arrow">↓</span>
            </span>
          </div>
        </div>
        <span className="hero-side">ARCHITECTURE · EXTERIORS · INTERIORS</span>
      </section>

      {/* Intro Section */}
      <section className="section intro">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              THE CDS PHILOSOPHY
            </p>
            <h2>
              Architecture is identity<br />
              <em>manifested in form.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              A building is never just a facade or a set of rooms. It is a living, breathing synthesis of structural ambition, environmental orientation, and human ritual.
            </p>
            <p>
              At Creative Design Studios (CDS), we eliminate the traditional friction between architects, exterior facade engineers, and interior designers. By unifying all three disciplines from day one, we craft residences, commercial headquarters, and hospitality venues that achieve absolute structural harmony.
            </p>
            <Action href="/studio">DISCOVER OUR PRACTICE</Action>
          </div>
        </div>
        <div className="wrap intro-rule">
          <span>STRUCTURAL RIGOR</span>
          <span>CONTEMPORARY FACADE ENGINEERING & TURNKEY INTERIORS</span>
          <span>01 — 04</span>
        </div>
      </section>

      {/* Featured Projects Portfolio */}
      <section className="section work-section">
        <div className="wrap">
          <SectionHead
            eyebrow="SELECTED COMMISSIONS"
            title={
              <>
                Landmarks engineered<br />
                <em>for presence and longevity.</em>
              </>
            }
            text="Explore a portfolio of private residential estates, contemporary facade engineering, and bespoke interior architecture."
            action={<Action href="/projects">VIEW COMPLETE ARCHIVE</Action>}
          />
          <div className="project-grid">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <p className="disclaimer">
            Curated architectural commissions, facade engineering concepts, and turnkey interior studies by Creative Design Studios.
          </p>
        </div>
      </section>

      {/* Spaces & Typologies Section */}
      <section className="section spaces-section" id="spaces">
        <div className="wrap">
          <SectionHead
            eyebrow="AREAS OF PRACTICE"
            title={
              <>
                Mastery across structure,<br />
                <em>elevation & living spaces.</em>
              </>
            }
            text="From ground-up villa architecture to dynamic facade cladding and atmospheric interior living spaces."
            action={<Action href="/services">Explore all capabilities</Action>}
          />
          <div className="spaces-grid">
            {rooms.map((room, i) => (
              <Link key={room.slug} className="space-card" href={`/spaces/${room.slug}`}>
                <img src={room.photos[0]} alt="" loading="lazy" />
                <div className="space-shade" />
                <span className="space-number">0{i + 1} /</span>
                <div className="space-copy">
                  <p>{room.note}</p>
                  <h3>{room.title}</h3>
                  <span>
                    Explore discipline <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="disclaimer">Representative architectural studies and material specifications by CDS.</p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy">
        <div className="philosophy-image">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85"
            alt="Modern architectural stone facade with ambient lighting"
            loading="lazy"
          />
        </div>
        <div className="philosophy-copy">
          <p className="eyebrow light">
            <span />
            THE INTEGRATED METHOD
          </p>
          <h2>
            Precision engineering.<br />
            <em>Sculptural presence.</em>
          </h2>
          <p>
            We bridge aerodynamic facade engineering, seismic structural intelligence, and artisanal interior joinery into one seamless execution. No compromises between exterior drama and interior comfort.
          </p>
          <Action href="/studio" light>
            OUR ENGINEERING CODE
          </Action>
          <span className="philosophy-number">01 / 04</span>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="wrap">
          <SectionHead
            eyebrow="CAPABILITIES & SERVICES"
            title={
              <>
                Full-spectrum design<br />
                <em>from foundation to fit-out.</em>
              </>
            }
            text="Whether engineering a private villa from greenfield ground or overhauling an existing exterior elevation and luxury interior."
            action={<Action href="/services">Detailed services</Action>}
          />
          <div className="service-cards">
            {services.map((service) => (
              <Link key={service.number} href="/services" className="service-card">
                <span className="service-card-number">{service.number} /</span>
                <Arrow className="service-card-arrow" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card-link">
                  Learn more <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The CDS Advantage */}
      <section className="section difference-section">
        <div className="wrap">
          <SectionHead
            eyebrow="THE CDS ADVANTAGE"
            title={
              <>
                Engineered with<br />
                <em>uncompromising precision.</em>
              </>
            }
            text="Why leading homeowners and commercial enterprises trust Creative Design Studios."
          />
          <div className="difference-grid">
            <article>
              <span>01 /</span>
              <h3>Architectural synergy</h3>
              <p>Exterior elevations and interior plans are developed simultaneously, guaranteeing flawless structural transitions.</p>
            </article>
            <article>
              <span>02 /</span>
              <h3>Advanced facade technology</h3>
              <p>Ventilated stone rainscreens, parametric solar shading, and weather-defying materials engineered for Northeast India&apos;s climate.</p>
            </article>
            <article>
              <span>03 /</span>
              <h3>Seismic & structural safety</h3>
              <p>Certified structural modeling, foundation engineering, and stringent building code compliance tailored to high-grade safety standards.</p>
            </article>
            <article>
              <span>04 /</span>
              <h3>Turnkey accountability</h3>
              <p>From initial municipal sanction drawings to site engineering, procurement, and final handover with total single-source accountability.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="wrap">
          <SectionHead
            eyebrow="OUR WORKFLOW"
            title={
              <>
                From site contour<br />
                <em>to architectural reality.</em>
              </>
            }
            text="Our structured 4-phase delivery system ensuring predictability, timeline adherence, and engineering excellence."
            action={<Action href="/services">Explore workflow</Action>}
          />
          <div className="process-cards">
            {approach.map((step) => (
              <article key={step.number}>
                <span>{step.number} /</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">
              <span />
              PROJECT CLARIFICATIONS
            </p>
            <h2>
              Frequently<br />
              <em>asked questions.</em>
            </h2>
            <p>Key information regarding our architectural, exterior facade, and turnkey interior design commissions.</p>
            <Action href="/contact">Draft your project brief</Action>
          </div>
          <div className="faq-list">
            <details>
              <summary>
                Does CDS manage both architecture and exterior design?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Yes. Creative Design Studios is a multidisciplinary practice. We engineer full structural architecture, 3D exterior elevations, facade cladding, landscaping, and complete turnkey interiors under one roof.
              </p>
            </details>
            <details>
              <summary>
                Can we commission CDS for an exterior facade renovation only?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Absolutely. We frequently reimagine existing residential and commercial elevations with contemporary parametric louvers, stone cladding, glass curtain walls, and architectural illumination.
              </p>
            </details>
            <details>
              <summary>
                What information is needed to begin an architectural project?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Site dimensions, plot orientation, location coordinates, municipal regulations, and your program requirements (e.g. number of floors, parking, target aesthetic). We conduct initial site visits to assess topography.
              </p>
            </details>
            <details>
              <summary>
                Where is the studio located and how can we schedule a consultation?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Our head atelier is located at 4th Floor, Chandas Tower, Hatigaon Main Road, opposite Hotel Riviera, Dispur, Guwahati. You can call or WhatsApp our team directly at +91 91010 44018 to arrange an in-person meeting.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="quote-section">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            THE CDS CREED
          </p>
          <blockquote>
            “True architecture does not merely occupy a plot—it commands light, <em>sculpts time,</em> and elevates the human spirit.”
          </blockquote>
          <p className="quote-sign">
            CREATIVE DESIGN STUDIOS <span>—</span> GUWAHATI
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
