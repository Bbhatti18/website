import Link from "next/link";
import {
  ADDRESS,
  ADDRESS_LINE,
  EMAIL,
  FACEBOOK_URL,
  HOURS,
  MAP_URL,
  PHONE_DISPLAY,
  PORTAL_URL,
  SECONDARY_PHONES,
  telLink,
} from "@/lib/hostel";
import { Wordmark } from "@/components/Wordmark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div>
          <Wordmark inverted />
          <p className="site-footer__tagline" style={{ marginTop: "1rem" }}>
            Safe, clean, study-friendly residence for female university students
            and working women at 6-C Faisal Garden opposite UMT Lahore.
          </p>
          <address>
            {ADDRESS_LINE}
            <br />
            <a href={telLink()}>{PHONE_DISPLAY}</a> &middot;{" "}
            {SECONDARY_PHONES.join(" / ")}
            <br />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <br />
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
              Facebook Page
            </a>{" "}
            &middot;{" "}
            <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
              Google Maps
            </a>
          </address>
        </div>

        <nav aria-label="Footer">
          <p className="site-footer__heading">Explore</p>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/rooms">Rooms &amp; Pricing</Link></li>
            <li><Link href="/girls-hostel-near-umt">Girls Hostel Near UMT</Link></li>
            <li><Link href="/facilities-and-safety">Safety &amp; Facilities</Link></li>
            <li><Link href="/admissions">Admissions, Rules &amp; FAQ</Link></li>
            <li><Link href="/contact">Location &amp; Contact</Link></li>
            <li><Link href={PORTAL_URL}>Resident Portal Overview</Link></li>
          </ul>
        </nav>

        <div>
          <p className="site-footer__heading">Hostel Timings</p>
          <ul>
            <li>Controlled access: {HOURS.access}</li>
            <li>Quiet study hours: {HOURS.quiet}</li>
            <li>Family tours by arrangement</li>
            <li>Female-only supervised premises</li>
          </ul>
        </div>
      </div>

      <div className="shell site-footer__base">
        <p>&copy; {new Date().getFullYear()} Al Riwaaq Girls Hostel</p>
        <p>Female-Only Residence &middot; {ADDRESS.locality}</p>
      </div>
    </footer>
  );
}
