import Link from "next/link";

export default function Brand({ footer = false, light = false }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? "footer-brand" : ""} ${light ? "brand-light" : ""}`}
      aria-label="Creative Design Studios home"
    >
      <img
        src={light || footer ? "/images/cds-logo-light.svg" : "/images/cds-logo.png"}
        alt="Creative Design Studios"
        className="brand-logo"
      />
    </Link>
  );
}
