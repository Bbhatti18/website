import { ADDRESS_LINE, MAP_EMBED_URL, MAP_URL } from "@/lib/hostel";

export function MapVisual() {
  if (!MAP_EMBED_URL) return null;

  return (
    <div className="contact-map-wrap">
      <div className="contact-map">
        <iframe
          title="Google Map showing Al Riwaaq Girls Hostel at 6-C Faisal Garden, Lahore"
          src={MAP_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="contact-map__bar">
        <div>
          <strong>Al Riwaaq Girls Hostel</strong>
          <span>{ADDRESS_LINE}</span>
        </div>
        <a
          href={MAP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary btn--small"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
