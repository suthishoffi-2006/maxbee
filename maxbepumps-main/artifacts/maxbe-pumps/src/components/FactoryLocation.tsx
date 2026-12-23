import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  createMailtoUrl,
  createWhatsAppUrl,
  factoryDirectionsUrl,
  factoryLocation,
  factoryMapEmbedUrl,
  factoryMapPlaceUrl,
  openMailboxCompose,
} from '../data/factory';

export function FactoryContactDetails({
  showCompanySummary = false,
}: {
  showCompanySummary?: boolean;
}) {
  return (
    <div className="factory-contact-details">
      {showCompanySummary && (
        <p className="factory-company-summary">
          Established in 1992 in Coimbatore, MAXBEE Industries manufactures and
          supplies the MAXBEE PUMPS brand. The company’s product range includes
          monoblock pumps, open well submersible pumps and slim 4-inch V4
          submersible pumps, designed for low-voltage conditions common in rural
          and semi-urban areas.
        </p>
      )}
      <div className="factory-contact-name">
        <MapPin size={19} aria-hidden="true" />
        <h3>Our Factory – Coimbatore &amp; Bangalore</h3>
      </div>
      <div className="factory-contact-row">
        <MapPin size={17} aria-hidden="true" />
        <address>
          <strong>Coimbatore Address:</strong>
          {factoryLocation.addressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
      </div>
      <div className="factory-contact-row">
        <MapPin size={17} aria-hidden="true" />
        <address>
          <strong>Bangalore Address:</strong>
          {factoryLocation.bangaloreAddressLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
      </div>
      <div className="factory-contact-row">
        <Phone size={17} aria-hidden="true" />
        <div className="factory-branch-phones">
          <div className="factory-phone-group">
            <b>Coimbatore:</b>
            {factoryLocation.coimbatorePhones.map((phone, index) => (
              <span className="factory-phone-link" key={`cbe-${phone.href}`}>
                {index > 0 && "· "}
                <a href={phone.href}>
                  {phone.label === "Factory"
                    ? `Factory: ${phone.value}`
                    : phone.value}
                </a>
              </span>
            ))}
          </div>
          <div className="factory-phone-group">
            <b>Bangalore:</b>
            {factoryLocation.bangalorePhones.map((phone, index) => (
              <span className="factory-phone-link" key={`blr-${phone.href}`}>
                {index > 0 && "· "}
                <a href={phone.href}>{phone.value}</a>
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="factory-contact-row">
        <a
          href={createMailtoUrl()}
          onClick={(event) => openMailboxCompose(event)}
          aria-label={`Email ${factoryLocation.email}`}
          style={{ display: "inline-flex", flex: "none", textDecoration: "none" }}
        >
          <Mail size={17} aria-hidden="true" />
        </a>
        <span>
          <b>Email:</b>{" "}
          <a
            href={createMailtoUrl()}
            onClick={(event) => openMailboxCompose(event)}
          >
            {factoryLocation.email}
          </a>
        </span>
      </div>
      <a
        className="factory-contact-row factory-whatsapp-row"
        href={createWhatsAppUrl(
          "Hello MAXBEE PUMPS, I would like to enquire about your pumps.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open WhatsApp chat with MAXBEE Pumps"
      >
        <FaWhatsapp size={17} aria-hidden="true" />
        <span>
          <b>WhatsApp:</b> Chat with MAXBEE Pumps
        </span>
      </a>
      <div className="factory-contact-row factory-business-hours">
        <Clock size={17} aria-hidden="true" />
        <span>
          <b>Business hours:</b> {factoryLocation.businessHours}
        </span>
      </div>
      <a
        className="factory-directions-link"
        href={factoryDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Navigation size={16} aria-hidden="true" />
        Get Directions
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export function FactoryMap({ variant }: { variant: 'compact' | 'large' }) {
  return <div className={`factory-map factory-map-${variant}`}>
    <div className="factory-map-viewport">
      <iframe
        title={`Google Maps location for ${factoryLocation.name}`}
        src={factoryMapEmbedUrl}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
    <a className="factory-map-search-link" href={factoryMapPlaceUrl} target="_blank" rel="noopener noreferrer">
      Open factory pin in Google Maps <ExternalLink size={15} aria-hidden="true"/>
    </a>
  </div>;
}

export function HomeFactoryLocation() {
  return <section className="section home-factory-section" aria-labelledby="home-factory-heading">
    <div className="container">
      <div className="section-head">
        <div><div className="eyebrow">Find Us In</div><h2 id="home-factory-heading">Our Factory – Coimbatore &amp; Bangalore</h2></div>
        <p>Find our factory and contact the MAXBEE team.</p>
      </div>
      <div className="home-factory-card">
        <FactoryContactDetails/>
        <FactoryMap variant="compact"/>
      </div>
    </div>
  </section>;
}

export function ContactFactoryLocation() {
  return <section className="section contact-factory-section" aria-labelledby="contact-factory-heading">
    <div className="container">
      <div className="section-head">
        <div><div className="eyebrow">Find Us In</div><h2 id="contact-factory-heading">Our Factory – Coimbatore &amp; Bangalore</h2></div>
        <p>Visit or contact our factory using the details below.</p>
      </div>
      <div className="contact-factory-layout">
        <article className="contact-factory-card"><FactoryContactDetails showCompanySummary/></article>
        <FactoryMap variant="large"/>
      </div>
    </div>
  </section>;
}
