import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import {
  bangaloreDirectionsUrl,
  bangaloreMapEmbedUrl,
  bangaloreMapPlaceUrl,
  createMailtoUrl,
  factoryDirectionsUrl,
  factoryLocation,
  factoryMapEmbedUrl,
  factoryMapPlaceUrl,
  openMailboxCompose,
} from "../data/factory";
import { HomeEnquirySection } from "./HomeEnquirySection";

type LocationCardData = {
  id: string;
  badge: string;
  title: string;
  addressLines: readonly string[];
  phones: readonly { label: string; value: string; href: string }[];
  mapTitle: string;
  mapEmbedUrl: string;
  mapPlaceUrl: string;
  directionsUrl: string;
};

const locations: LocationCardData[] = [
  {
    id: "coimbatore",
    badge: "Main Factory · Coimbatore",
    title: "Coimbatore",
    addressLines: factoryLocation.addressLines,
    phones: factoryLocation.coimbatorePhones,
    mapTitle: `Google Maps location for ${factoryLocation.name}`,
    mapEmbedUrl: factoryMapEmbedUrl,
    mapPlaceUrl: factoryMapPlaceUrl,
    directionsUrl: factoryDirectionsUrl,
  },
  {
    id: "bangalore",
    badge: "Branch Office · Karnataka",
    title: "Bangalore",
    addressLines: factoryLocation.bangaloreAddressLines,
    phones: factoryLocation.bangalorePhones,
    mapTitle: "Google Maps location for MAXBE INDUSTRIES Bangalore Branch",
    mapEmbedUrl: bangaloreMapEmbedUrl,
    mapPlaceUrl: bangaloreMapPlaceUrl,
    directionsUrl: bangaloreDirectionsUrl,
  },
];

function resolveBranchFromUrl(searchString: string): "coimbatore" | "bangalore" | null {
  const param = new URLSearchParams(searchString).get("branch")?.toLowerCase();
  if (param === "coimbatore" || param === "bangalore") return param;
  const hash = typeof window !== "undefined" ? window.location.hash.toLowerCase() : "";
  if (hash === "#branch-coimbatore" || hash === "#coimbatore") return "coimbatore";
  if (hash === "#branch-bangalore" || hash === "#bangalore") return "bangalore";
  return null;
}

export function ContactUsSection() {
  const [location] = useLocation();
  const search = useSearch();
  const [selectedBranch, setSelectedBranch] = useState<"coimbatore" | "bangalore" | null>(() =>
    resolveBranchFromUrl(search),
  );

  useEffect(() => {
    const updateFromUrl = () => {
      const next = resolveBranchFromUrl(window.location.search);
      setSelectedBranch(next);
      if (next) {
        window.setTimeout(() => {
          const el = document.getElementById(`branch-${next}`);
          el?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
            block: "start",
          });
        }, 70);
      } else if (window.location.hash.toLowerCase() === "#contact-enquiry") {
        window.setTimeout(() => {
          const el = document.getElementById("contact-enquiry");
          el?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
            block: "start",
          });
        }, 90);
      }
    };

    updateFromUrl();
    window.addEventListener("hashchange", updateFromUrl);
    return () => window.removeEventListener("hashchange", updateFromUrl);
  }, [location, search]);

  return (
    <>
      <section
        className="page-hero"
        aria-labelledby="contact-page-heading"
      >
        <div className="container">
          <div className="eyebrow">Contact Us</div>
          <h1 id="contact-page-heading">Contact Us</h1>
          <p>Connect with MAXBEE for reliable pump solutions and enquiries.</p>
        </div>
      </section>

      <section
        className="section contact-locations-section"
        aria-labelledby="contact-locations-heading"
      >
        <div className="container">
          <div className="contact-locations-header">
            <div className="eyebrow">FIND US IN</div>
            <h2 id="contact-locations-heading">
              Our Locations – <span>Coimbatore &amp; Bangalore</span>
            </h2>
            <p>
              Visit our Coimbatore manufacturing facility or our Bangalore
              branch office, or reach our team directly by phone, email, or
              WhatsApp.
            </p>
          </div>

          <div className="contact-locations-grid">
            {locations.map((loc) => {
              const isSelected = selectedBranch === loc.id;
              return (
              <article
                id={`branch-${loc.id}`}
                className={`contact-location-card${isSelected ? " is-selected" : ""}`}
                key={loc.id}
              >
                <div className="contact-location-card-head">
                  <div className="contact-location-head-meta">
                    <span className="contact-location-badge">{loc.badge}</span>
                  </div>
                  <h3>{loc.title}</h3>
                </div>

                <div className="contact-location-card-body">
                  <div className="contact-location-row">
                    <a
                      className="contact-location-icon"
                      href={loc.mapPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${loc.title} location in Google Maps`}
                    >
                      <MapPin size={16} aria-hidden="true" />
                    </a>
                    <div>
                      <strong>Address</strong>
                      <a
                        className="contact-location-address-link"
                        href={loc.mapPlaceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${loc.title} address in Google Maps`}
                      >
                        <address>
                          {loc.addressLines.map((line) => (
                            <span key={line}>{line}</span>
                          ))}
                        </address>
                      </a>
                    </div>
                  </div>

                  <div className="contact-location-row">
                    <span className="contact-location-icon" aria-hidden="true">
                      <Phone size={16} />
                    </span>
                    <div>
                      <strong>Phone</strong>
                      <p className="contact-location-phones">
                        {loc.phones.map((phone) => (
                          <span className="contact-location-phone-item" key={phone.href}>
                            <a href={phone.href}>
                              {phone.label === "Factory"
                                ? `Factory: ${phone.value}`
                                : phone.value}
                            </a>
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  <div className="contact-location-row">
                    <a
                      className="contact-location-icon"
                      href={createMailtoUrl()}
                      onClick={(event) => openMailboxCompose(event)}
                      aria-label={`Email ${factoryLocation.email}`}
                    >
                      <Mail size={16} aria-hidden="true" />
                    </a>
                    <div>
                      <strong>Email</strong>
                      <p>
                        <a
                          href={createMailtoUrl()}
                          onClick={(event) => openMailboxCompose(event)}
                        >
                          {factoryLocation.email}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="contact-location-row">
                    <span className="contact-location-icon" aria-hidden="true">
                      <Clock size={16} />
                    </span>
                    <div>
                      <strong>Open Time</strong>
                      <p>{factoryLocation.businessHours}</p>
                    </div>
                  </div>
                </div>

                <div className="contact-location-map-wrap">
                  <div className="contact-location-map">
                    <iframe
                      title={loc.mapTitle}
                      src={loc.mapEmbedUrl}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="contact-location-map-actions">
                    <a
                      href={loc.mapPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Google Maps{" "}
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Navigation size={14} aria-hidden="true" /> Get Directions
                    </a>
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      <HomeEnquirySection sectionId="contact-enquiry" />
    </>
  );
}
