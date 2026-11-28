import Link from "next/link";

export default function Brand({ footer = false }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? "footer-brand" : ""}`}
      aria-label="Creative Design Studios home"
    >
      <img
        src="/images/cds-logo.png"
        alt="Creative Design Studios"
        className="brand-logo"
      />
    </Link>
  );
}
