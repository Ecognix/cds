import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "../../../lib/rooms";
import { Action, Cta, SectionHead } from "../../../components/Site";

export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  return {
    title: `${room?.title || "Discipline"} | Creative Design Studios (CDS)`,
    description: room?.intro || "Bespoke architectural and facade design by Creative Design Studios.",
  };
}

export default async function SpacePage({ params }) {
  const { slug } = await params;
  const index = rooms.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const room = rooms[index];
  const next = rooms[(index + 1) % rooms.length];

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          DESIGN DISCIPLINE
        </p>
        <h1>
          {room.title}
          <em>.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>{room.intro}</p>
          <Link href="/#spaces">ALL DISCIPLINES</Link>
        </div>
      </section>

      <div className="wide-image project-hero-image">
        <img src={room.photos[0]} alt={`Architectural execution of ${room.title.toLowerCase()} by CDS`} />
      </div>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              TECHNICAL & SPATIAL APPROACH
            </p>
            <h2>
              Engineered for<br />
              <em>lasting impact.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">{room.description}</p>
            <p>
              Each commission undergoes rigorous structural analysis, 3D visualization, and precise material selection. Discuss your architectural requirements with our team.
            </p>
            <Action href="/contact">CONSULT ON YOUR PROJECT</Action>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="wrap">
          <SectionHead
            eyebrow="ENGINEERING HIGHLIGHTS"
            title={
              <>
                Technical parameters that define<br />
                <em>architectural longevity.</em>
              </>
            }
          />
          <div className="value-grid">
            {room.details.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1} /</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section room-gallery-section">
        <div className="wrap">
          <SectionHead
            eyebrow="PORTFOLIO GALLERY"
            title={
              <>
                Excellence in<br />
                <em>form & execution.</em>
              </>
            }
            text="Explore structural elevations, facade details, and refined interior environments executed by our studio."
          />
          <div className="room-gallery">
            {room.photos.map((image, i) => (
              <figure key={image}>
                <img
                  src={image}
                  alt={`Creative Design Studios architectural inspiration ${i + 1}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
          <p className="disclaimer">
            Curated architectural and facade studies reflecting the engineering capabilities of Creative Design Studios.
          </p>
        </div>
      </section>

      <section className="section next-project wrap">
        <p className="eyebrow">
          <span />
          EXPLORE ANOTHER DISCIPLINE
        </p>
        <h2>
          {next.title}
          <em>.</em>
        </h2>
        <Action href={`/spaces/${next.slug}`}>EXPLORE THIS DISCIPLINE</Action>
      </section>

      <Cta />
    </>
  );
}
