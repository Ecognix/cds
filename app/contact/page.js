import ContactForm from "../../components/ContactForm";
import { mapQuery, studioAddress, whatsappLink } from "../../lib/contact";
import { Arrow } from "../../components/Icons";

export const metadata = {
  title: "Contact Studio | Creative Design Studios (CDS)",
  description:
    "Connect with the architects and project directors at Creative Design Studios in Dispur, Guwahati to discuss your architecture, exterior facade, or interior commission.",
};

export default function Contact() {
  const whatsapp = whatsappLink(
    "Hello Creative Design Studios, I would like to consult on an architectural, exterior or interior project."
  );

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          INITIATE A COMMISSION
        </p>
        <h1>
          A landmark structure starts<br />
          <em>with an ambitious dialogue.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Whether planning a new residential villa, an exterior facade transformation, a commercial showroom, or turnkey interior architecture, we are ready to collaborate.
          </p>
          <span>04 / GET IN TOUCH</span>
        </div>
      </section>

      <section className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">
              <span />
              YOUR PROJECT SCOPE
            </p>
            <h2>
              Tell us about<br />
              <em>your site & vision.</em>
            </h2>
            <p className="contact-copy">
              Every commission begins with a brief. Fill out our structured project questionnaire so our architects can prepare a preliminary site review and feasibility roadmap.
            </p>
            <div className="contact-note">
              <span>DIRECT ATELIER LINE</span>
              <p>Prefer an immediate telephone or WhatsApp conversation with our principal architects?</p>
              {whatsapp ? (
                <a href={whatsapp} className="contact-whatsapp" target="_blank" rel="noopener noreferrer">
                  CONNECT ON WHATSAPP (+91 91010 44018) <Arrow />
                </a>
              ) : (
                <p className="contact-unavailable">Call / WhatsApp: +91 91010 44018</p>
              )}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section location-section">
        <div className="wrap location-grid">
          <div>
            <p className="eyebrow">
              <span />
              VISIT OUR DESIGN HEADQUARTERS
            </p>
            <h2>
              The studio<br />
              <em>in Guwahati.</em>
            </h2>
            <p className="location-address">{studioAddress}</p>
            <a
              className="action"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <Arrow />
            </a>
            <p className="map-note">
              Client consultations are conducted at our design atelier on the 4th Floor of Chandas Tower, Dispur. Prior appointment is recommended to ensure our project directors are available.
            </p>
          </div>
          <iframe
            title="Map of Creative Design Studios in Chandas Tower, Dispur, Guwahati"
            src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </>
  );
}
