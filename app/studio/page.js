import { Action, Cta } from "../../components/Site";
import { instagramUrl } from "../../lib/contact";
import { Arrow } from "../../components/Icons";

export const metadata = {
  title: "The Studio | Creative Design Studios (CDS)",
  description:
    "Explore the architectural, exterior facade, and interior design practice of Creative Design Studios in Guwahati.",
};

export default function Studio() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          THE ARCHITECTURAL PRACTICE
        </p>
        <h1>
          Form, engineering &<br />
          <em>aesthetic conviction.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Creative Design Studios brings together licensed architects, facade engineers, and interior specialists to deliver unified built environments.
          </p>
          <span>01 / THE PRACTICE</span>
        </div>
      </section>

      <div className="wide-image">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
          alt="Contemporary luxury villa architecture with illuminated facade and pool"
        />
      </div>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              OUR PRACTICE
            </p>
            <h2>
              Multidisciplinary mastery.<br />
              <em>Unified execution.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              Founded on the belief that a building should be conceived as a single continuous work of art, Creative Design Studios (CDS) bridges the gap between exterior architecture and turnkey interior living.
            </p>
            <p>
              Located in Chandas Tower, Dispur, Guwahati, our practice has grown into one of the region&apos;s most dynamic design studios. We combine advanced 3D computational facade modeling, structural engineering rigor, and refined artisanal interior craftsmanship.
            </p>
            <p>
              From ambitious private residential estates and contemporary commercial complexes to turnkey luxury apartments, we oversee every square foot with relentless attention to detail.
            </p>
            <Action href="/contact">CONSULT OUR ARCHITECTS</Action>
          </div>
        </div>
      </section>

      {/* Practice Capabilities Feature */}
      <section className="section designer-section">
        <div className="wrap designer-grid">
          <div className="designer-feature">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85"
              alt="Architectural structure and engineering by Creative Design Studios"
            />
            <div className="designer-photo-shade" />
            <div className="designer-photo-caption">
              <span>MULTIDISCIPLINARY DESIGN ATELIER</span>
              <strong>100+</strong>
              <span>PROJECTS ENGINEERED ACROSS ASSAM & REGION</span>
            </div>
          </div>
          <p className="swipe-hint">Swipe to explore</p>
          <div className="designer-copy">
            <p className="eyebrow">
              <span />
              THE DESIGN COLLECTIVE
            </p>
            <h2>
              Creative Design<br />
              <em>Studios.</em>
            </h2>
            <p className="designer-role">ARCHITECTURAL DESIGN · EXTERIOR FACADES · TURNKEY INTERIORS</p>
            <p>
              Our studio operates as an integrated laboratory of ideas. By housing architects, structural engineers, facade detailers, and interior stylists under one collaborative roof, we eliminate design fragmentation.
            </p>
            <p>
              Headquartered at Chandas Tower, Dispur, Guwahati, CDS has delivered private villas, luxury bungalows, corporate offices, and hospitality retreats designed for resilience, climatic adaptability, and commanding aesthetic presence.
            </p>
            <a className="action" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Follow our projects on Instagram <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="section values">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            OUR GUIDING PILLARS
          </p>
          <h2>
            Excellence in<br />
            <em>concept, envelope & space.</em>
          </h2>
          <div className="value-grid">
            <article>
              <span>01</span>
              <h3>Contextual Architecture</h3>
              <p>Every structure responds intelligently to site topography, solar trajectory, rainfall patterns, and natural ventilation.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Facade Engineering</h3>
              <p>Exterior elevations balance striking visual geometry with weather-defying materials, thermal efficiency, and dynamic night lighting.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Turnkey Cohesion</h3>
              <p>Interior spaces naturally complete the exterior architecture, creating an unbroken continuum of luxury and function.</p>
            </article>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
