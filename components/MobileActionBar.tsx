import Link from "next/link";
import { waLink } from "@/lib/hostel";
import { WhatsAppIcon } from "@/components/icons";

export function MobileActionBar() {
  return (
    <div className="mobile-bar" role="region" aria-label="Quick actions">
      <a
        className="mobile-bar__btn mobile-bar__btn--wa"
        href={waLink("Assalam-o-alaikum, I'd like to ask about room availability at Al Riwaaq Girls Hostel.")}
      >
        <WhatsAppIcon size={16} />
        WhatsApp Us
      </a>
      <Link className="mobile-bar__btn mobile-bar__btn--book" href="/#apply">
        Book a Visit
      </Link>
    </div>
  );
}
