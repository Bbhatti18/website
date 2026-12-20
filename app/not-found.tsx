import Link from "next/link";
import { PORTAL_URL } from "@/lib/hostel";

export default function NotFound() {
  return (
    <main id="main">
      <section className="section" style={{ minHeight: "55vh", display: "grid", alignItems: "center" }}>
        <div className="shell" style={{ maxWidth: "40rem" }}>
          <span className="eyebrow">404</span>
          <h1>Page not found</h1>
          <p className="lead">
            This page is no longer available. Visit the home page or open the
            resident portal.
          </p>
          <div className="page-hero__ctas">
            <Link href="/" className="btn btn--primary">
              Back to Home
            </Link>
            <a
              href={PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              Resident Portal
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
