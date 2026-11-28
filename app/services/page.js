import { approach, services } from "../../lib/data";
import { Cta } from "../../components/Site";

export const metadata = {
  title: "Disciplines & Services | Creative Design Studios (CDS)",
  description:
    "Explore our full suite of architectural design, exterior facade engineering, turnkey interior architecture, and construction management in Guwahati.",
};

export default function Services() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          DESIGN & ARCHITECTURAL DISCIPLINES
        </p>
        <h1>
          From site blueprint<br />
          <em>to built reality.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Seamless integration of full structural architecture, contemporary exterior facade engineering, and turnkey interior fit-outs.
          </p>
          <span>03 / WHAT WE DELIVER</span>
        </div>
      </section>

      <section className="section services-detail">
        <div className="wrap">
          <div className="service-list">
            {services.map((service) => (
              <article key={service.number}>
                <span>{service.number}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            HOW WE OPERATE
          </p>
          <h2>
            A structured,<br />
            <em>engineered methodology.</em>
          </h2>
          <div className="value-grid approach-grid">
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

      <Cta />
    </>
  );
}
