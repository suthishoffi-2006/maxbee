import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { Link, Route, Switch, useLocation, useSearch } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  Cog,
  Droplets,
  Eye,
  Factory,
  Globe,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Maximize,
  Minimize,
  Pause,
  Phone,
  PhoneCall,
  Play,
  Search,
  Store,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa6";
import { ContactFactoryLocation } from "./components/FactoryLocation";
import { ContactUsSection } from "./components/ContactUsSection";
import { ExploreRangeProcessSection } from "./components/ExploreRangeProcess";
import { MonoblockVariationsSection } from "./components/MonoblockVariations";
import { OpenwellVariationsSection } from "./components/OpenwellVariations";
import {
  SubmersibleVariationsSection,
  type SubmersibleVariationFilter,
} from "./components/SubmersibleVariations";
import {
  bangaloreMapPlaceUrl,
  createMailtoUrl,
  createWhatsAppUrl,
  factoryLocation,
  factoryMapPlaceUrl,
  openMailboxCompose,
} from "./data/factory";
import {
  type PumpMatch,
} from "./data/pump-finder";
import {
  categories,
  categoryBySlug,
  productNavigationCategories,
  productNavigationCategoryBySlug,
  productModelBySlug,
  products,
  type ProductModel,
} from "./data/products";
import { socialLinks } from "./data/social";

// Official MAXBEE product catalogue brochure PDF.
const officialCataloguePdfUrl: string | null = "/assets/maxbee-product-catalogue.pdf";

function resolveProductFilter(slug: string): string {
  if (productNavigationCategoryBySlug(slug)?.view) return slug;
  if (slug === "monoblock") {
    return "domestic-pumpsets-single-phase";
  }
  if (slug === "openwell") {
    return "horizontal-openwell";
  }
  if (slug === "v4-submersible") {
    return "4-inch-borewell-submersible-pumpsets-single-phase";
  }
  return "all";
}

type CompanyHistoryMilestone = {
  id: string;
  year: string;
  heading: string;
  description: string;
  icon: typeof BadgeCheck;
};

const companyHistoryMilestones: CompanyHistoryMilestone[] = [
  {
    id: "registration",
    year: "1992",
    heading: "MAXBEE Registration",
    description:
      "MAXBEE Pumps was registered, marking the beginning of the company's journey.",
    icon: BadgeCheck,
  },
  {
    id: "new-building",
    year: "2001",
    heading: "New Building Established",
    description: "A new company building was established.",
    icon: Building2,
  },
  {
    id: "bangalore-branch",
    year: "2012",
    heading: "Bangalore Branch",
    description:
      "Bangalore branch operations started and have continued to the present.",
    icon: Factory,
  },
  {
    id: "mysore-branch",
    year: "2022",
    heading: "Mysore Branch",
    description:
      "A Mysore branch was established as part of the dealer network.",
    icon: Store,
  },
  {
    id: "jss-technical-class",
    year: "2024",
    heading: "JSS College Technical Class",
    description:
      "MAXBEE participated in or conducted a technical class at JSS College.",
    icon: GraduationCap,
  },
];

function PeacockLogo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`peacock-logo ${className}`.trim()}
      aria-hidden="true"
    />
  );
}

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${footer ? " brand-footer" : ""}`}
      data-testid="link-brand"
    >
      <span className="maxbee-wordmark">
        <PeacockLogo />
        <span className="maxbee-name">MAX<span>BEE</span><sup className="maxbee-reg" aria-hidden="true">®</sup><small>LOW VOLTAGE KING</small></span>
      </span>
      <span className="sr-only">Home</span>
    </Link>
  );
}

function SocialLinks({ className }: { className: string }) {
  const whatsappUrl = createWhatsAppUrl(
    "Hello MAXBEE PUMPS, I would like to enquire about your pumps.",
  );
  const items = [
    { label: "WhatsApp", url: whatsappUrl, Icon: FaWhatsapp },
    ...["Instagram", "Facebook", "YouTube"].flatMap((label) => {
      const social = socialLinks.find((link) => link.label === label);
      if (!social) return [];
      const Icon =
        label === "Instagram"
          ? FaInstagram
          : label === "Facebook"
            ? FaFacebookF
            : FaYoutube;
      return [{ label, url: social.url, Icon }];
    }),
  ];

  return (
    <div className={className} aria-label="MAXBEE on social media">
      {items.map(({ label, url, Icon }) => (
        <a
          key={label}
          className="social-action"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open MAXBEE Pumps on ${label}`}
          title={label}
        >
          <Icon size={20} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      focusable="false"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.82 9.82 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.893-9.884 2.64.001 5.12 1.03 6.985 2.897a9.825 9.825 0 0 1 2.892 6.99c-.003 5.45-4.438 9.885-9.887 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.89c-.001 2.096.547 4.142 1.588 5.946L0 24l6.335-1.662a11.933 11.933 0 0 0 5.71 1.453h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.41z" />
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [activeProductCategory, setActiveProductCategory] = useState<
    string | null
  >(null);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof window !== "undefined" && window.localStorage.getItem("maxbee-theme") === "dark"
      ? "dark"
      : "light",
  );
  const [location] = useLocation();
  const productsTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
    setDropdown(null);
    setActiveProductCategory(null);
  }, [location]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("maxbee-theme", theme);
  }, [theme]);
  useEffect(() => {
    if (!dropdown) return;
    const closeOnOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Element) || !event.target.closest(".nav-group")) setDropdown(null);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    return () => document.removeEventListener("pointerdown", closeOnOutside);
  }, [dropdown]);
  const openFromKeyboard = (name: string) => {
    setDropdown(name);
    window.requestAnimationFrame(() =>
      document
        .querySelector<HTMLElement>(`[data-dropdown="${name}"] a`)
        ?.focus(),
    );
  };
  const closeDropdown = () => {
    const previous = dropdown;
    setDropdown(null);
    if (previous === "products") productsTrigger.current?.focus();
  };
  return (
    <>
      <header className="header">
        <nav className="nav" aria-label="Main navigation">
          <Brand />
          <div
            className={`navlinks ${open ? "open" : ""}`}
            onKeyDown={(event) => {
              if (event.key === "Escape" && dropdown) {
                event.preventDefault();
                closeDropdown();
              }
            }}
          >
            <Link href="/" className={location === "/" ? "active" : ""}>
              Home
            </Link>
            <div className="nav-group">
              <button
                ref={productsTrigger}
                type="button"
                className={`nav-trigger ${location.startsWith("/products") ? "active" : ""}`}
                aria-expanded={dropdown === "products"}
                aria-controls="products-dropdown"
                aria-haspopup="true"
                onClick={(event) => {
                  // Keep the click local: the trigger only toggles the menu and
                  // must never trigger navigation, scrolling or form submission.
                  event.preventDefault();
                  event.stopPropagation();
                  setDropdown((current) =>
                    current === "products" ? null : "products",
                  );
                }}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    openFromKeyboard("products");
                  }
                }}
                data-testid="button-nav-products"
              >
                Products <ChevronDown size={14} />
              </button>
              {dropdown === "products" && (
                <div
                  className="nav-dropdown"
                  id="products-dropdown"
                  data-dropdown="products"
                  aria-label="Product categories"
                >
                  {productNavigationCategories.map((category) =>
                    category.subcategories ? (
                      <div
                        className="nav-product-category"
                        key={category.slug}
                      >
                        <button
                          type="button"
                          className="nav-product-category-trigger"
                          aria-expanded={
                            activeProductCategory === category.slug
                          }
                          aria-controls={`nav-product-${category.slug}`}
                          onClick={() =>
                            setActiveProductCategory((current) =>
                              current === category.slug ? null : category.slug,
                            )
                          }
                        >
                          <span>{category.name}</span>
                          <ChevronDown size={14} aria-hidden="true" />
                        </button>
                        <div
                          id={`nav-product-${category.slug}`}
                          className={`nav-product-subcategories ${
                            activeProductCategory === category.slug ? "open" : ""
                          }`}
                          aria-hidden={
                            activeProductCategory !== category.slug
                          }
                        >
                          <div>
                            {category.subcategories.map((subcategory) => (
                              <Link
                                href={`/products/${subcategory.slug}`}
                                key={subcategory.slug}
                                tabIndex={
                                  activeProductCategory === category.slug
                                    ? 0
                                    : -1
                                }
                                onClick={() => setDropdown(null)}
                              >
                                {subcategory.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={`/products/${category.slug}`}
                        key={category.slug}
                        onClick={() => setDropdown(null)}
                      >
                        {category.name}
                      </Link>
                    ),
                  )}
                </div>
              )}
            </div>
            <Link
              href="/our-branches"
              className={
                location === "/our-branches" ||
                location === "/find-a-dealer"
                  ? "active"
                  : ""
              }
            >
              Our Branches
            </Link>
            <Link
              href="/catalogue"
              className={location === "/catalogue" ? "active" : ""}
            >
              Catalogue
            </Link>
            <Link
              href="/about"
              className={location === "/about" ? "active" : ""}
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className={location === "/contact" ? "active" : ""}
            >
              Contact Us
            </Link>
            <a className="mobile-call-link" href="tel:9245104596">
              <PhoneCall size={17} aria-hidden="true" /> Call 9245104596
            </a>
          </div>
          <SocialLinks className="header-socials" />
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => {
              setOpen(!open);
              if (open) setDropdown(null);
            }}
            data-testid="button-menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>
      </header>
    </>
  );
}

function Footer() {
  const [activeProductCategory, setActiveProductCategory] = useState<
    string | null
  >(null);
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <Brand footer />
            <p className="footer-tagline">Est. 1992 · The Low Voltage King</p>
            <SocialLinks className="footer-socials" />
          </div>
          <div className="footer-col footer-links-col">
            <h2>Our Products</h2>
            {productNavigationCategories.map((category) =>
              category.subcategories ? (
                <div
                  className="footer-product-category"
                  key={category.slug}
                >
                  <button
                    type="button"
                    className="footer-product-category-trigger"
                    aria-expanded={
                      activeProductCategory === category.slug
                    }
                    aria-controls={`footer-product-${category.slug}`}
                    onClick={() =>
                      setActiveProductCategory((current) =>
                        current === category.slug ? null : category.slug,
                      )
                    }
                  >
                    <ChevronRight
                      size={14}
                      className="footer-arrow-icon"
                      aria-hidden="true"
                    />
                    <span>{category.name}</span>
                    <ChevronDown
                      size={14}
                      className="footer-product-chevron"
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`footer-product-${category.slug}`}
                    className={`footer-product-subcategories ${
                      activeProductCategory === category.slug ? "open" : ""
                    }`}
                    aria-hidden={activeProductCategory !== category.slug}
                  >
                    <div>
                      {category.subcategories.map((subcategory) => (
                        <Link
                          href={`/products/${subcategory.slug}`}
                          key={subcategory.slug}
                          tabIndex={
                            activeProductCategory === category.slug ? 0 : -1
                          }
                        >
                          <ChevronRight
                            size={14}
                            className="footer-arrow-icon"
                            aria-hidden="true"
                          />
                          <span>{subcategory.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  href={`/products/${category.slug}`}
                  key={category.slug}
                >
                  <ChevronRight
                    size={14}
                    className="footer-arrow-icon"
                    aria-hidden="true"
                  />
                  <span>{category.name}</span>
                </Link>
              ),
            )}
          </div>
          <div className="footer-col footer-links-col">
            <h2>Company</h2>
            <Link href="/about">
              <ChevronRight
                size={14}
                className="footer-arrow-icon"
                aria-hidden="true"
              />
              <span>About Us</span>
            </Link>
            <Link href="/our-branches">
              <ChevronRight
                size={14}
                className="footer-arrow-icon"
                aria-hidden="true"
              />
              <span>Our Branches</span>
            </Link>
            <Link href="/catalogue">
              <ChevronRight
                size={14}
                className="footer-arrow-icon"
                aria-hidden="true"
              />
              <span>Catalogue</span>
            </Link>
            <Link href="/contact">
              <ChevronRight
                size={14}
                className="footer-arrow-icon"
                aria-hidden="true"
              />
              <span>Contact Us</span>
            </Link>
          </div>
          <div className="footer-col footer-contact">
            <h2>Contact Us</h2>
            <span className="footer-contact-branch">Coimbatore</span>
            {factoryLocation.coimbatorePhones.map((phone) => (
              <a
                className="footer-phone-link"
                href={phone.href}
                key={`footer-cbe-${phone.href}`}
              >
                <Phone
                  size={14}
                  className="footer-info-icon"
                  aria-hidden="true"
                />
                <span>
                  {phone.label === "Factory"
                    ? `Factory: ${phone.value}`
                    : phone.value}
                </span>
              </a>
            ))}
            <span className="footer-contact-branch">Bangalore</span>
            {factoryLocation.bangalorePhones.map((phone) => (
              <a
                className="footer-phone-link"
                href={phone.href}
                key={`footer-blr-${phone.href}`}
              >
                <Phone
                  size={14}
                  className="footer-info-icon"
                  aria-hidden="true"
                />
                <span>{phone.value}</span>
              </a>
            ))}
          </div>
          <div className="footer-col footer-branches">
            <h2>Branch Locations</h2>
            <a
              className="footer-branch-block"
              href={factoryMapPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Coimbatore Branch location in Google Maps"
            >
              <MapPin
                size={15}
                className="footer-info-icon"
                aria-hidden="true"
              />
              <address>
                <strong>Coimbatore Branch:</strong>
                {factoryLocation.addressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </a>
            <a
              className="footer-branch-block"
              href={bangaloreMapPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Bangalore Branch location in Google Maps"
            >
              <MapPin
                size={15}
                className="footer-info-icon"
                aria-hidden="true"
              />
              <address>
                <strong>Bangalore Branch:</strong>
                {factoryLocation.bangaloreAddressLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-bottom-contact">
            <a
              className="footer-bottom-link"
              href={createMailtoUrl()}
              onClick={(event) => openMailboxCompose(event)}
            >
              <Mail
                size={15}
                className="footer-info-icon"
                aria-hidden="true"
              />
              <span>{factoryLocation.email}</span>
            </a>
            <span className="footer-bottom-sep" aria-hidden="true" />
            <a
              className="footer-bottom-link"
              href="https://maxbeepumps.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe
                size={15}
                className="footer-info-icon"
                aria-hidden="true"
              />
              <span>maxbeepumps.com</span>
            </a>
          </div>
          <span className="footer-copyright">
            © 2026 MAXBEE Pumps | Developed and Maintained by Code Core Global
            Hitech Solutions
          </span>
        </div>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const search = useSearch();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth",
            block: "start",
          });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }

    // Always open new routes and category views at the top instead of keeping
    // the previous scroll position (e.g., when navigating from the footer).
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" as ScrollBehavior,
    });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    return undefined;
  }, [location, search]);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const cursor = document.createElement("div");
    cursor.className = "industrial-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);
    const move = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      cursor.classList.add("is-visible");
      cursor.classList.toggle("is-action", event.target instanceof Element && !!event.target.closest("a, button, input, select, textarea"));
    };
    const hide = () => cursor.classList.remove("is-visible");
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      cursor.remove();
    };
  }, []);
  useEffect(() => {
    const main = mainRef.current;
    if (
      !main ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const targets = Array.from(
      main.querySelectorAll<HTMLElement>(
        ".page-hero, main > section, main > nav.category-breadcrumb, main > .notfound",
      ),
    );
    const revealTargets = targets.flatMap((target) => {
      if (target.classList.contains("product-detail-section")) {
        return Array.from(
          target.querySelectorAll<HTMLElement>(
            ".product-detail-image,.category-detail-copy",
          ),
        );
      }
      return [target];
    });
    revealTargets.forEach((target, index) => {
      const motion = target.matches(".hero,.page-hero")
        ? "hero"
        : target.classList.contains("about-story-section") ||
            target.closest(".about-story-section")
          ? "story"
          : target.classList.contains("home-category-grid") ||
              target.closest(".home-category-grid")
            ? "supply"
            : target.classList.contains("product-detail-image")
              ? "detail-image"
              : target.classList.contains("category-detail-copy")
                ? "detail-copy"
                : target.classList.contains("catalogue-download-panel") ||
                    target.closest(".catalogue-page")
                  ? "catalogue"
                  : target.classList.contains("contact-enquiry-section")
                    ? "contact"
                    : target.classList.contains("band")
                      ? "next-step"
                      : "section";
      target.dataset.scrollReveal = motion;
      target.style.setProperty(
        "--scroll-reveal-delay",
        `${Math.min(index % 3, 2) * 55}ms`,
      );
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scroll-reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -7% 0px" },
    );
    revealTargets.forEach((target) => observer.observe(target));
    revealTargets.forEach((target) =>
      target.classList.add("scroll-reveal-ready"),
    );
    return () => {
      observer.disconnect();
      revealTargets.forEach((target) =>
        target.classList.remove("scroll-reveal-ready", "scroll-reveal-visible"),
      );
    };
  }, [location, children]);
  const routePath = location.split("?")[0];
  const selectedProductCategory =
    routePath === "/products"
      ? new URLSearchParams(window.location.search).get("category")
      : routePath.startsWith("/products/")
        ? (() => {
            const slug = routePath.slice("/products/".length);
            return (
              categoryBySlug(slug)?.slug ??
              productModelBySlug(slug)?.categorySlug ??
              null
            );
          })()
        : null;
  const waterScene =
    routePath === "/"
      ? "home"
      : selectedProductCategory
        ? selectedProductCategory
        : routePath === "/products"
          ? "products"
          : routePath === "/applications/agriculture"
            ? "agriculture"
            : routePath === "/about"
              ? "about"
              : routePath === "/contact" || routePath === "/dealers"
                ? "contact"
                : "default";
  const pageStyles = [
    location === "/about" && "ui-about",
    location === "/contact" && "ui-contact",
    location === "/catalogue" && "ui-catalogue",
    location === "/catalogue-dashboard" && "ui-catalogue-dashboard",
    location === "/find-a-dealer" && "ui-dealer-finder",
    (location === "/products" || location.startsWith("/products/")) &&
      "ui-products",
    (location === "/applications/agriculture" ||
      location === "/applications/domestic") &&
      "ui-application",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={`site${routePath === "/" ? " site-homepage" : ""}${pageStyles ? ` ui-enhanced ${pageStyles}` : ""}`}
    >
      <div
        className={`water-background water-background--${waterScene}`}
        aria-hidden="true"
      />
      <a className="skip-to-content" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" key={location.split("?")[0]} ref={mainRef} className="page-route">
        {children}
      </main>
      <Footer />
    </div>
  );
}

function Meta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | MAXBEE Pumps`;
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement("meta");
      desc.setAttribute("name", "description");
      document.head.appendChild(desc);
    }
    desc.setAttribute("content", description);
  }, [title, description]);
  return null;
}

function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const topic =
    typeof children === "string"
      ? children
          .toLowerCase()
          .replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
          .replace(/\bMaxbee\b/g, "MAXBEE")
      : children;
  return <div className={`eyebrow ${className}`.trim()}>{topic}</div>;
}

function withoutTrailingFullStop(text: string) {
  return text.replace(/\.+$/, "");
}

function CategoryIcon({ categorySlug }: { categorySlug: string }) {
  const Icon =
    categorySlug === "openwell"
      ? Droplets
      : categorySlug === "v4-submersible"
        ? Zap
        : Cog;
  return <Icon size={20} strokeWidth={1.8} aria-hidden="true" />;
}

function PageHero({
  kicker,
  title,
  text,
  className = "",
  kickerClassName = "",
}: {
  kicker: string;
  title: string;
  text: string;
  className?: string;
  kickerClassName?: string;
}) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="container">
        <Eyebrow className={kickerClassName}>{kicker}</Eyebrow>
        <h1>{withoutTrailingFullStop(title)}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
function CTA({
  title,
  text,
  href = "/contact",
  label = "Contact MAXBEE",
  className = "",
}: {
  title: string;
  text: string;
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <section className={`band ${className}`.trim()}>
      <div className="container band-inner">
        <div>
          <Eyebrow>THE NEXT STEP</Eyebrow>
          <h2>{withoutTrailingFullStop(title)}</h2>
          <p>{text}</p>
        </div>
        <Link className="btn" href={href}>
          {label}
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

function PromoVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(70);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return;
    video.muted = true;
    video.volume = 0.7;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.5 && !reducedMotion && !manuallyPaused.current) {
          video.play().then(() => setMessage("")).catch(() => setMessage("Tap play to start the video."));
        } else if (entry.intersectionRatio < 0.5) {
          video.pause();
        }
      },
      { threshold: [0, 0.5, 1] },
    );
    observer.observe(frame);
    const onFullscreenChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, []);

  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      manuallyPaused.current = true;
      video.pause();
      return;
    }
    try {
      manuallyPaused.current = false;
      await video.play();
      setMessage("");
    } catch {
      manuallyPaused.current = true;
      setMessage("Playback could not start. Please try again.");
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.volume === 0) {
      video.volume = 0.7;
      setVolume(70);
    }
  };

  const setSoundLevel = (level: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = level / 100;
    video.muted = level === 0;
    setVolume(level);
    setMuted(video.muted);
  };

  const toggleFullscreen = async () => {
    const frame = frameRef.current;
    if (!frame) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (frame.requestFullscreen) await frame.requestFullscreen();
      else (videoRef.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void } | null)?.webkitEnterFullscreen?.();
    } catch {
      setMessage("Fullscreen is not available on this device.");
    }
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return "0:00";
    return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
  };

  return (
    <section
      ref={sectionRef}
      className={`promo-video-section${isVisible ? " is-visible" : ""}`}
      aria-labelledby="promo-video-title"
    >
      <div className="promo-video-inner">
        <div className="promo-video-heading">
          <span className="promo-motion-tag">MAXBEE</span>
          <h2 id="promo-video-title">
            Built <span className="promo-video-title-accent">To Keep</span>{" "}
            Water Moving
          </h2>
          <p>
            MAXBEE manufactures reliable Monoblock, Open Well, and Submersible
            Pumps for agricultural, domestic, and industrial applications,
            delivering dependable performance and durability.
          </p>
        </div>
        <div className="promo-video-stage">
          <div className="promo-video-frame" ref={frameRef}>
          <video
            ref={videoRef}
            className="promo-video"
            width={848}
            height={480}
            muted
            playsInline
            preload="metadata"
            poster="/images/maxbee-monoblock-original.jpeg"
            aria-label="MAXBEE promotional video"
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            onTimeUpdate={(event) => setProgress(event.currentTarget.currentTime)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onVolumeChange={(event) => {
              setMuted(event.currentTarget.muted);
              setVolume(Math.round(event.currentTarget.volume * 100));
            }}
            onError={() => setMessage("The video could not be loaded. Please try again later.")}
          >
            <source src="/videos/maxbee-promo.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
          <div className="promo-video-controls" aria-label="Video controls">
            <button type="button" onClick={() => void togglePlay()} aria-label={playing ? "Pause video" : "Play video"}>
              {playing ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
            </button>
            <span className="promo-video-time">{formatTime(progress)} <span aria-hidden="true">/</span> {formatTime(duration)}</span>
            <input
              className="promo-video-progress"
              type="range"
              min="0"
              max={duration || 1}
              step="0.1"
              value={Math.min(progress, duration || 1)}
              aria-label="Video progress"
              onChange={(event) => {
                const time = Number(event.target.value);
                if (videoRef.current) videoRef.current.currentTime = time;
                setProgress(time);
              }}
            />
            <button type="button" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Mute video"}>
              {muted ? <VolumeX size={19} /> : <Volume2 size={19} />}
            </button>
            <input
              className="promo-video-volume"
              type="range"
              min="0"
              max="100"
              value={muted ? 0 : volume}
              aria-label="Video volume"
              onChange={(event) => setSoundLevel(Number(event.target.value))}
            />
            <button type="button" onClick={() => void toggleFullscreen()} aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}>
              {fullscreen ? <Minimize size={19} /> : <Maximize size={19} />}
            </button>
          </div>
          {message && <p className="promo-video-message" role="status">{message}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Meta
        title="MAXBEE PUMPS — Reliable Pumps"
        description="Explore MAXBEE monoblock, open well submersible and V4 submersible pump products."
      />
      <section className="hero" aria-label="Hero section">
        <div className="hero-inner animate-in">
          <div className="hero-copy">
            <span className="hero-kicker">Est. 1992 · The Low Voltage King</span>
            <h1>Powering Every <span className="hero-highlight">Drop</span> With Performance</h1>
            <p>
              Explore MAXBEE’s low-voltage pumping solutions for agriculture,
              irrigation, water management and industry. Discover our pump
              ranges or learn about the company behind them.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact#contact-enquiry">
                Send Enquiry <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <figure className="hero-showroom">
            <img
              src="/images/maxbee-showroom.png"
              alt="MAXBEE PUMPS showroom display with MAXBEE branding and pump products"
              width={1024}
              height={1024}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>
      <PromoVideoSection />
      <CTA
        title="Need A Pump? Let’s Find The Right One For You"
        text="Tell us about your application and water requirement. Contact MAXBEE to check product information and availability."
        href="/contact"
        label="Contact MAXBEE"
        className="next-step-pump"
      />
    </>
  );
}

function ProductCard({
  product,
  finderMatch,
  showVisual = true,
}: {
  product: ProductModel;
  finderMatch?: PumpMatch;
  showVisual?: boolean;
}) {
  const category = categoryBySlug(product.categorySlug);
  const whatsappUrl = createWhatsAppUrl(
    `Hello MAXBEE PUMPS, I am interested in the ${product.name} (Model: ${product.model}). Please share more details and pricing.`,
  );
  return (
    <article className="product-card">
      {showVisual && (
        <Link
          href={`/products/${product.slug}`}
          className="product-card-visual"
        >
          <div className="home-product-image product-visual-placeholder">
            <span className="product-visual-mark" aria-hidden="true">
              <Cog size={40} strokeWidth={1.4} />
            </span>
            <span className="product-visual-kicker">MAXBEE PUMPS · MODEL</span>
            <strong>{product.model}</strong>
          </div>
        </Link>
      )}
      <div className="product-body">
        <div className="category-kicker">
          {category?.icon} {category?.name}
        </div>
        <p className="product-model">Model: {product.model}</p>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-spec-highlights">
          <span>
            <small>Motor Power</small>
            <b>{product.motorPower}</b>
          </span>
          <span>
            <small>Max Head</small>
            <b>{product.maxHead}</b>
          </span>
        </div>
        {finderMatch && (
          <div className="finder-match-checks">
            {(["match", "mismatch", "unknown"] as const).map((status) => {
              const checks = finderMatch.checks.filter(
                (check) => check.status === status,
              );
              if (!checks.length) return null;
              return (
                <div className="finder-match-check-group" key={status}>
                  <strong>
                    {status === "match"
                      ? "Yes"
                      : status === "mismatch"
                        ? "No"
                        : "Check"}
                  </strong>
                  <ul>
                    {checks.map((check) => (
                      <li key={check.label}>
                        <b>{check.label}:</b> {check.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
        <div className="product-card-actions">
          <Link
            className="btn product-view-link"
            href={`/products/${product.slug}`}
          >
            <Eye size={16} aria-hidden="true" />
            View Details
          </Link>
          <a
            className="quote-link whatsapp-enquiry"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire <MessageCircle size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ProductGallery({ product }: { product: ProductModel }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const galleryViews = product.galleryViews?.length ? product.galleryViews : null;
  const selectedView = galleryViews
    ? galleryViews[selectedIndex] ?? galleryViews[0]
    : null;

  return (
    <figure className="category-detail-image product-detail-image product-gallery">
      {galleryViews && selectedView ? (
        <>
          <img
            className="product-gallery-main-image"
            key={selectedView.image}
            src={selectedView.image}
            alt={selectedView.alt}
            fetchPriority="high"
          />
          <div
            className="product-gallery-thumbnails"
            role="group"
            aria-label={`${product.model} product image views`}
          >
            {galleryViews.map((view, index) => (
              <button
                key={view.label}
                type="button"
                className={`product-gallery-thumbnail${selectedIndex === index ? " is-active" : ""}`}
                aria-pressed={selectedIndex === index}
                aria-label={`Show ${view.label.toLowerCase()} view of ${product.model}`}
                onClick={() => setSelectedIndex(index)}
              >
                <img src={view.image} alt="" loading="lazy" />
                <span>{view.label}</span>
              </button>
            ))}
          </div>
          <figcaption aria-live="polite">{selectedView.label} view</figcaption>
        </>
      ) : (
        <div className="product-visual-placeholder product-detail-placeholder">
          <span className="product-visual-mark" aria-hidden="true">
            <Cog size={52} strokeWidth={1.25} />
          </span>
          <span className="product-visual-kicker">
            MAXBEE PUMPS · {product.model}
          </span>
          <strong>{product.name}</strong>
        </div>
      )}
    </figure>
  );
}

function Products() {
  const [location] = useLocation();
  const selectedCategory = new URLSearchParams(
    window.location.search,
  ).get("category");
  const initialFilter = selectedCategory
    ? resolveProductFilter(selectedCategory)
    : "all";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(initialFilter);
  const [activeProductCategory, setActiveProductCategory] = useState<
    string | null
  >(null);
  useEffect(() => setFilter(initialFilter), [initialFilter, location]);
  const activeNavigationCategory = productNavigationCategoryBySlug(filter);
  const activeView = activeNavigationCategory?.view;
  const legacyCategorySlug =
    filter === "domestic-pumpsets-single-phase"
      ? "monoblock"
      : filter === "horizontal-openwell" ||
          filter === "vertical-openwell"
        ? "openwell"
        : filter.startsWith("4-inch-borewell")
          ? "v4-submersible"
          : undefined;
  const shown = products.filter((product) => {
    const category = categoryBySlug(product.categorySlug);
    const matchesText =
      `${product.name} ${product.model} ${product.description} ${category?.name ?? ""}`
        .toLowerCase()
        .includes(query.trim().toLowerCase());
    return (
      matchesText &&
      (filter === "all" || product.categorySlug === legacyCategorySlug)
    );
  });
  const setCategory = (category: string) => setFilter(category);
  return (
    <>
      <Meta
        title="Product Catalogue"
        description="Browse MAXBEE monoblock, open well submersible, and submersible pump models."
      />
      <PageHero
        kicker="COMPLETE RANGE"
        title="Product Catalogue"
        text="Browse monoblock, open well submersible, and 4-inch borewell pump models."
      />
      <section className="section product-listing-section">
        <div className="container">
          <div className="catalog-tools">
            <label className="searchbox">
              <Search size={18} />
              <input
                aria-label="Search products"
                placeholder="Search products…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div
              className="product-category-filters"
              role="group"
              aria-label="Category filters"
            >
              <button
                type="button"
                className={filter === "all" ? "active" : ""}
                onClick={() => setCategory("all")}
              >
                All Products
              </button>
              {productNavigationCategories.map((category) =>
                category.subcategories ? (
                  <div
                    className="product-category-accordion"
                    key={category.slug}
                  >
                    <button
                      type="button"
                      className={`product-category-main ${
                        category.subcategories.some(
                          (subcategory) => subcategory.slug === filter,
                        )
                          ? "active"
                          : ""
                      }`}
                      aria-expanded={
                        activeProductCategory === category.slug
                      }
                      aria-controls={`product-filter-${category.slug}`}
                      onClick={() =>
                        setActiveProductCategory((current) =>
                          current === category.slug ? null : category.slug,
                        )
                      }
                    >
                      <CategoryIcon categorySlug={category.slug} />
                      <span>{category.name}</span>
                      <ChevronDown size={14} aria-hidden="true" />
                    </button>
                    <div
                      id={`product-filter-${category.slug}`}
                      className={`product-category-submenu ${
                        activeProductCategory === category.slug ? "open" : ""
                      }`}
                      aria-hidden={
                        activeProductCategory !== category.slug
                      }
                    >
                      <div>
                        {category.subcategories.map((subcategory) => (
                          <button
                            type="button"
                            key={subcategory.slug}
                            className={
                              filter === subcategory.slug ? "active" : ""
                            }
                            tabIndex={
                              activeProductCategory === category.slug ? 0 : -1
                            }
                            onClick={() => setCategory(subcategory.slug)}
                          >
                            {subcategory.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    key={category.slug}
                    className={
                      filter === category.slug ? "active" : ""
                    }
                    onClick={() => setCategory(category.slug)}
                  >
                    <CategoryIcon categorySlug={category.slug} />
                    {category.name}
                  </button>
                ),
              )}
            </div>
            {filter === "all" && (
              <p className="product-result-count" aria-live="polite">
                {shown.length} {shown.length === 1 ? "product" : "products"}
              </p>
            )}
          </div>
          {activeView === "domestic-single-phase" && (
            <MonoblockVariationsSection />
          )}
          {(activeView === "horizontal-openwell" ||
            activeView === "vertical-openwell") && (
            <OpenwellVariationsSection
              showHeader={activeView === "vertical-openwell"}
              showMovedSlide={activeView === "horizontal-openwell"}
            />
          )}
          {activeView &&
            activeView !== "domestic-single-phase" &&
            activeView !== "horizontal-openwell" &&
            activeView !== "vertical-openwell" && (
              <SubmersibleVariationsSection
                filter={activeView as SubmersibleVariationFilter}
                showHeader={activeView !== "v4-single-phase"}
              />
            )}
          {filter === "all" && (
            <div className="catalog-grid">
              {shown.length ? (
                shown.map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    showVisual={true}
                  />
                ))
              ) : (
                <div className="empty">
                  No products match your search. Try another model or category.
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function ProductDetail({ params }: { params: { slug?: string } }) {
  const product = params.slug ? productModelBySlug(params.slug) : undefined;
  if (!product) {
    const navigationCategory = params.slug
      ? productNavigationCategoryBySlug(params.slug)
      : undefined;
    if (navigationCategory?.view) {
      const activeView = navigationCategory.view;
      return (
        <>
          <Meta
            title={navigationCategory.name}
            description={navigationCategory.description}
          />
          <PageHero
            kicker="PRODUCT RANGE"
            title={
              activeView === "vertical-openwell"
                ? "VERTICAL OPENWELL"
                : navigationCategory.name
            }
            text={navigationCategory.description}
          />
          <section className="section category-product-range-section">
            <div className="container">
              {activeView === "domestic-single-phase" && (
                <MonoblockVariationsSection showHeader={false} />
              )}
              {(activeView === "horizontal-openwell" ||
                activeView === "vertical-openwell") && (
                <OpenwellVariationsSection
                  showHeader={false}
                  showMovedSlide={activeView === "horizontal-openwell"}
                />
              )}
              {activeView !== "domestic-single-phase" &&
                activeView !== "horizontal-openwell" &&
                activeView !== "vertical-openwell" && (
                  <SubmersibleVariationsSection
                    filter={activeView as SubmersibleVariationFilter}
                    showHeader={
                      activeView !== "v4-single-phase" &&
                      activeView !== "v4-three-phase" &&
                      activeView !== "v6-radial-flow"
                    }
                  />
                )}
            </div>
          </section>
        </>
      );
    }
    const category = params.slug ? categoryBySlug(params.slug) : undefined;
    if (!category) return <NotFound />;
    const categoryProducts = products.filter(
      (item) => item.categorySlug === category.slug,
    );
    return (
      <>
        <Meta
          title={category.name}
          description={`${category.name} pump models in the MAXBEE product catalogue.`}
        />
        <PageHero
          kicker="PRODUCT RANGE"
          title={category.name}
          text={category.description}
        />
        <section className="section category-product-range-section">
          <div className="container">
            {category.slug === "monoblock" && <MonoblockVariationsSection />}
            {category.slug === "openwell" && <OpenwellVariationsSection />}
            {category.slug === "v4-submersible" && <SubmersibleVariationsSection />}
            {category.slug !== "monoblock" && category.slug !== "openwell" && category.slug !== "v4-submersible" && (
              <div className="catalog-grid">
                {categoryProducts.map((item) => (
                  <ProductCard
                    product={item}
                    key={item.slug}
                    showVisual={true}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </>
    );
  }
  const category = categoryBySlug(product.categorySlug);
  if (!category) return <NotFound />;
  const whatsappUrl = createWhatsAppUrl(
    `Hello MAXBEE PUMPS, I am interested in the ${product.name} (Model: ${product.model}). Please share more details and pricing.`,
  );
  const related = products.filter(
    (item) =>
      item.categorySlug === product.categorySlug && item.slug !== product.slug,
  );
  return (
    <>
      <Meta
        title={`${product.name} ${product.model}`}
        description={`${product.name}, model ${product.model}. ${product.description}`}
      />
      <nav className="container category-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/products">Products</Link>
        <span>/</span>
        <Link href={`/products?category=${category.slug}`}>
          {category.name}
        </Link>
        <span>/</span>
        <span aria-current="page">{product.model}</span>
      </nav>
      <section className="section product-detail-section">
        <div className="container product-detail-layout">
          <ProductGallery key={product.slug} product={product} />
          <div className="category-detail-copy">
            <article className="product-detail-summary">
              <span className="category-kicker">
                <CategoryIcon categorySlug={category.slug} />
                {category.name}
              </span>
              <h1>{product.name}</h1>
              {product.model !== "MB-0.5HP" && (
                <p className="product-detail-model">Model: {product.model}</p>
              )}
              <p>{product.description}</p>
              <h2>Technical Specifications</h2>
              <div className="product-detail-specs">
                {(
                  product.specifications ?? [
                    { label: "Motor Power", value: product.motorPower },
                    { label: "Max Head", value: product.maxHead },
                  ]
                ).map((spec) => (
                  <div className="product-specification" key={spec.label}>
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>
              {product.features && (
                <>
                  <h2>Key Features</h2>
                  <ul className="product-feature-list">
                    {product.features.map((feature) => (
                      <li key={feature}>
                        <Check size={16} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {product.applications && (
                <>
                  <h2>Suitable For</h2>
                  <div className="product-application-chips">
                    {product.applications.map((application) => (
                      <span key={application}>{application}</span>
                    ))}
                  </div>
                </>
              )}
              <div className="product-detail-actions">
                <a
                  className="btn whatsapp-enquiry product-action-icon-button action-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} />
                  <span className="product-action-label">WhatsApp Enquiry</span>
                </a>
                <a
                  className="btn outline product-action-icon-button action-call"
                  href="tel:9245104596"
                >
                  <PhoneCall size={16} aria-hidden="true" />
                  <span className="product-action-label">Call Us</span>
                </a>
                <span
                  className="product-detail-action-break"
                  aria-hidden="true"
                />
                <a
                  className="btn outline product-video-link product-video-button product-action-icon-button action-video"
                  href="https://youtu.be/oVi2zkgylWo?si=g3-Q_1wx1seD_iJB"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Play
                    size={16}
                    fill="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="product-action-label">
                    Play Product Video
                  </span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section product-quote-section" id="request-quote">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>ENQUIRE ABOUT THIS MODEL</Eyebrow>
              <h2>Request a Quote</h2>
            </div>
            <p>
              Prepare a product-specific email enquiry draft using your device.
            </p>
          </div>
          <ContactForm initialProduct={product.slug} />
        </div>
      </section>
      {related.length > 0 && (
        <section className="section related-products-section">
          <div className="container">
            <div className="section-head">
              <div>
                <Eyebrow>MORE IN THIS RANGE</Eyebrow>
                <h2>Related Products</h2>
              </div>
              <p>Other models in {category.name}.</p>
            </div>
            <div className="catalog-grid">
              {related.map((item) => (
                <ProductCard product={item} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Catalogue() {
  return (
    <>
      <Meta
        title="MAXBEE Product Catalogue"
        description="Browse listed MAXBEE pump ranges and check availability of the official product catalogue PDF."
      />
      <PageHero
        kicker="Pumping Solutions"
        title="MAXBEE Catalogue"
        text="Explore the pump categories currently listed on this website."
      />
      <section className="section catalogue-page">
        <div className="container">
          <div className="catalogue-download-panel">
            {officialCataloguePdfUrl ? (
              <a
                className="catalogue-preview catalogue-brochure-preview"
                href={officialCataloguePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open MAXBEE Product Brochure PDF in a new tab"
              >
                <img
                  src="/assets/maxbee-brochure-page-1.jpg"
                  alt="MAXBEE Pumps Product Brochure — Page 1"
                  width={3060}
                  height={1980}
                  decoding="async"
                />
                <img
                  src="/assets/maxbee-brochure-page-2.jpg"
                  alt="MAXBEE Pumps Product Brochure — Page 2"
                  width={3060}
                  height={1980}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            ) : (
              <div className="catalogue-preview" aria-hidden="true">
                <span className="catalogue-wordmark">MAXBEE</span>
                <span>PRODUCT RANGE</span>
                <strong>Catalogue</strong>
                <small>Official brochure not supplied</small>
              </div>
            )}
            <div className="catalogue-download-copy">
              <Eyebrow>OFFICIAL PRODUCT BROCHURE</Eyebrow>
              <h2>
                {officialCataloguePdfUrl
                  ? "MAXBEE Product Catalogue"
                  : "Catalogue PDF currently unavailable"}
              </h2>
              <p>
                {officialCataloguePdfUrl
                  ? "Open or download the official 2-page MAXBEE product brochure."
                  : "The official MAXBEE brochure PDF has not been supplied for this website. No placeholder or generated file is presented as the brochure. Browse the listed pump ranges or contact MAXBEE to request verified catalogue information."}
              </p>
              {officialCataloguePdfUrl ? (
                <div className="catalogue-actions">
                  <a
                    className="btn"
                    href={officialCataloguePdfUrl}
                    download="MAXBEE_Product_Catalogue.pdf"
                  >
                    Download Catalogue PDF <ArrowRight size={16} />
                  </a>
                  <a
                    className="btn outline"
                    href={officialCataloguePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in New Tab <ArrowRight size={16} />
                  </a>
                </div>
              ) : (
                <a
                  className="btn"
                  href={createMailtoUrl("Request for MAXBEE product catalogue")}
                  onClick={(event) =>
                    openMailboxCompose(
                      event,
                      "Request for MAXBEE product catalogue",
                    )
                  }
                >
                  Request Catalogue Availability <ArrowRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Application({ kind }: { kind: "agriculture" | "domestic" }) {
  const farm = kind === "agriculture";
  return (
    <>
      <Meta
        title={farm ? "Agricultural applications" : "Domestic applications"}
        description={`Explore water-pump considerations for ${farm ? "agriculture and irrigation" : "household water management"} with MAXBEE Pumps.`}
      />
      <PageHero
        kicker={farm ? "APPLICATION · AGRICULTURE" : "APPLICATION · DOMESTIC"}
        title={
          farm
            ? "Water is part of every field decision."
            : "Water for the everyday rhythm of home."
        }
        text={
          farm
            ? "For irrigation, crop water management and farm use, the right starting point is understanding the water source and where it needs to travel."
            : "For a home, begin with the water source, storage arrangement and the places water needs to reach."
        }
      />
      <section className="section">
        <div className="container split">
          <div className="story-panel application-note">
            <Eyebrow>{farm ? "FIELD CHECKLIST" : "HOME CHECKLIST"}</Eyebrow>
            <h3>
              {farm ? "Information to gather" : "Household details to note"}
            </h3>
            <ul>
              {(farm
                ? [
                    "Water source and seasonal variation",
                    "Where water needs to travel",
                    "Approximate requirement and lifting height, if known",
                  ]
                : [
                    "Water source and storage arrangement",
                    "Floors, tanks or fixtures to be supplied",
                    "Approximate height and daily use, if known",
                  ]
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="status">
              Planning guidance only · confirm requirements with a qualified
              professional
            </span>
          </div>
          <div className="story-copy">
            <Eyebrow>{farm ? "FIELD TO SOURCE" : "SOURCE TO TAP"}</Eyebrow>
            <h2>
              {farm
                ? "Start with the source. Then map the route."
                : "A useful first conversation starts at home."}
            </h2>
            <p>
              {farm
                ? "Borewell, open well, surface water or a storage tank: each source raises different questions. Note your approximate water requirement and lifting height if you know them."
                : "Consider where water comes from, whether there is a tank or sump, and which floors or fixtures need supply. Approximate height and usage can help a qualified professional understand the setup."}
            </p>
            <p>
              These pages offer general planning prompts only. MAXBEE product
              range and specifications are awaiting official confirmation.
            </p>
            <Link href="/contact" className="btn">
              Contact MAXBEE <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container section-head">
          <div>
            <Eyebrow>THREE THINGS TO NOTE</Eyebrow>
            <h2>Bring Useful Context To The Conversation</h2>
          </div>
          <p>
            Unknown is a valid answer. A qualified professional should verify
            every installation requirement.
          </p>
        </div>
        <div className="container tile-grid">
          {(farm
            ? [
                [
                  "01",
                  "Water source",
                  "Borewell, open well, surface water or storage.",
                ],
                [
                  "02",
                  "Where it goes",
                  "Distance, height and irrigation layout, if known.",
                ],
                [
                  "03",
                  "Power available",
                  "Single-phase, three-phase, solar or not sure.",
                ],
              ]
            : [
                [
                  "01",
                  "Water source",
                  "Municipal, borewell, tank, sump or another source.",
                ],
                [
                  "02",
                  "Building layout",
                  "Floors, tank position and approximate height.",
                ],
                [
                  "03",
                  "Daily use",
                  "Household needs and times of highest demand.",
                ],
              ]
          ).map(([n, t, d]) => (
            <div className="tile" key={n}>
              <span className="tile-num">{n} / NOTE</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA
        title="Take What You Know. Leave The Rest Blank"
        text="Share your water source and requirements directly with MAXBEE for product guidance."
      />
    </>
  );
}

function ContactForm({
  dealer = false,
  initialProduct = "",
}: {
  dealer?: boolean;
  initialProduct?: string;
}) {
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(initialProduct);
  const fieldPrefix = dealer ? "dealer" : "contact";
  useEffect(() => setSelectedProduct(initialProduct), [initialProduct]);
  const selectedModel = products.find(
    (product) => product.slug === selectedProduct,
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const emailInput = form.elements.namedItem("email");
    const businessName = String(data.get("businessName") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const state = String(data.get("state") ?? "").trim();
    const businessType = String(data.get("businessType") ?? "").trim();
    const businessExperience = String(
      data.get("businessExperience") ?? "",
    ).trim();
    const expectedRequirements = String(
      data.get("expectedRequirements") ?? "",
    ).trim();
    const dealerCategories = data
      .getAll("dealerCategories")
      .map((value) => String(value));
    const phoneDigits = phone.replace(/\D/g, "");
    if (
      !name ||
      !phone ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15 ||
      !message ||
      (dealer && !email) ||
      (dealer &&
        (!businessName ||
          !city ||
          !state ||
          !businessType ||
          dealerCategories.length === 0)) ||
      !(emailInput instanceof HTMLInputElement) ||
      !emailInput.checkValidity()
    ) {
      setError(
        dealer
          ? "Enter your name, business name, valid phone number, valid email, city, state, business type and message; select at least one product category."
          : "Enter your name, a valid phone number and message. If provided, check that your email address is valid.",
      );
      setNotice("");
      return;
    }
    const subject = dealer
      ? "Dealer enquiry"
      : selectedModel
        ? `Quote request: ${selectedModel.model}`
        : "MAXBEE Pumps enquiry";
    const details = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      selectedModel
        ? `Product: ${selectedModel.name} (${selectedModel.model})`
        : "",
      dealer ? `Business: ${businessName}` : "",
      dealer ? `City: ${city}` : "",
      dealer ? `State: ${state}` : "",
      dealer ? `Business type: ${businessType}` : "",
      dealer && businessExperience
        ? `Existing business experience: ${businessExperience}`
        : "",
      dealer && expectedRequirements
        ? `Estimated business requirements / order volume: ${expectedRequirements}`
        : "",
      dealer
        ? `Interested product categories: ${dealerCategories.join(", ")}`
        : "",
      "",
      message,
    ]
      .filter((line) => line)
      .join("\n");
    setError("");
    setNotice(
      "If your device supports email links, an enquiry draft should open. The website has not sent your request; review and send it in your email application.",
    );
    window.location.href = `mailto:${factoryLocation.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
  };
  return (
    <form className="form-card" onSubmit={submit} noValidate>
      {error && (
        <div
          className="notice"
          role="alert"
          style={{ borderLeftColor: "#C91D28", marginBottom: 18 }}
        >
          {error}
        </div>
      )}
      {notice && (
        <div className="notice" role="status">
          {notice} If no draft opens, email{" "}
          <a
            href={createMailtoUrl()}
            onClick={(event) => openMailboxCompose(event)}
          >
            {factoryLocation.email}
          </a>
          .
        </div>
      )}
      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${fieldPrefix}-name`}>Full Name *</label>
          <input
            id={`${fieldPrefix}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
          />
        </div>
        <div className="field">
          <label htmlFor={`${fieldPrefix}-phone`}>Mobile Number *</label>
          <input
            id={`${fieldPrefix}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="9245104596"
          />
        </div>
        {dealer && (
          <div className="field wide">
            <label htmlFor="dealer-business-name">
              Company or Business Name *
            </label>
            <input
              id="dealer-business-name"
              name="businessName"
              required
              autoComplete="organization"
              placeholder="Your business name"
            />
          </div>
        )}
        <div className="field wide">
          <label htmlFor={`${fieldPrefix}-email`}>
            Email Address{dealer ? " *" : " (optional)"}
          </label>
          <input
            id={`${fieldPrefix}-email`}
            name="email"
            type="email"
            required={dealer}
            autoComplete="email"
            placeholder="your@email.com"
          />
        </div>
        {dealer ? (
          <>
            <div className="field">
              <label htmlFor="dealer-city">City *</label>
              <input
                id="dealer-city"
                name="city"
                required
                autoComplete="address-level2"
                placeholder="City"
              />
            </div>
            <div className="field">
              <label htmlFor="dealer-state">State *</label>
              <input
                id="dealer-state"
                name="state"
                required
                autoComplete="address-level1"
                placeholder="State"
              />
            </div>
            <div className="field wide">
              <label htmlFor="dealer-business-type">Business Type *</label>
              <select
                id="dealer-business-type"
                name="businessType"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select business type
                </option>
                {[
                  "Motor dealer",
                  "Pump distributor",
                  "Agricultural equipment supplier",
                  "Retailer",
                  "Industrial products supplier",
                  "Other",
                ].map((type) => (
                  <option value={type} key={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <fieldset className="field wide dealer-category-field">
              <legend>Product Categories of Interest *</legend>
              <div className="dealer-category-options">
                {categories.map((category) => (
                  <label key={category.slug}>
                    <input
                      type="checkbox"
                      name="dealerCategories"
                      value={category.name}
                    />
                    <span>{category.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="field wide">
              <label htmlFor="dealer-business-experience">
                Existing Business Experience (optional)
              </label>
              <textarea
                id="dealer-business-experience"
                name="businessExperience"
                rows={3}
                placeholder="Briefly describe your experience, if relevant."
              />
            </div>
            <div className="field wide">
              <label htmlFor="dealer-expected-requirements">
                Estimated Business Requirements or Order Volume (optional)
              </label>
              <textarea
                id="dealer-expected-requirements"
                name="expectedRequirements"
                rows={3}
                placeholder="Share an estimate only if you already have one."
              />
            </div>
          </>
        ) : (
          <div className="field wide">
            <label htmlFor="contact-product">Product Interest</label>
            <select
              id="contact-product"
              name="product"
              value={selectedProduct}
              onChange={(event) => setSelectedProduct(event.target.value)}
            >
              <option value="">— Select a model (optional) —</option>
              {categories.map((category) => (
                <optgroup key={category.slug} label={category.name}>
                  {products
                    .filter((product) => product.categorySlug === category.slug)
                    .map((product) => (
                      <option key={product.slug} value={product.slug}>
                        {product.model}
                      </option>
                    ))}
                </optgroup>
              ))}
              <option value="general">General Enquiry</option>
            </select>
          </div>
        )}
        <div className="field wide">
          <label htmlFor={`${fieldPrefix}-message`}>Additional Message *</label>
          <textarea
            id={`${fieldPrefix}-message`}
            name="message"
            required
            rows={4}
            placeholder={
              selectedModel
                ? `I'm interested in the ${selectedModel.model}. Please provide more details.`
                : "Share a little about your enquiry."
            }
          />
        </div>
      </div>
      <p className="form-delivery-note">
        {dealer
          ? "Dealer enquiries are prepared as an email draft on your device. This website has no dealer-lead submission backend."
          : "Enquiry delivery uses your device’s email application. No backend submission service is configured on this website."}
      </p>
      <button className="btn" type="submit" data-testid="button-submit-enquiry">
        Prepare Email Enquiry{" "}
        <ArrowRight size={15} />
      </button>
    </form>
  );
}

function Contact({ dealer = false }: { dealer?: boolean }) {
  useEffect(() => {
    if (window.location.hash !== "#enquiry-form") return;
    window.requestAnimationFrame(() =>
      document.getElementById("enquiry-form")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      }),
    );
  }, []);
  const categoryParam =
    new URLSearchParams(window.location.search).get("category") ?? "";
  const productParam =
    new URLSearchParams(window.location.search).get("product") ?? "";
  const initialProduct =
    products.find((product) => product.slug === productParam)?.slug ??
    products.find((product) => product.categorySlug === categoryParam)?.slug ??
    "";
  return (
    <>
      <Meta
        title={dealer ? "Dealer enquiry" : "Contact MAXBEE INDUSTRIES"}
        description="Contact MAXBEE Industries in Coimbatore about pump products, quotations and factory directions."
      />
      {!dealer && <ContactUsSection />}
      {dealer && (
        <>
          <PageHero
            kicker="DEALER NETWORK"
            title="Become a MAXBEE Dealer"
            text="Share your business details and product interests with MAXBEE."
          />
          <section className="section contact-enquiry-section" id="enquiry-form">
            <div className="container contact-layout">
              <div className="contact-intro">
                <Eyebrow>DEALER ENQUIRY</Eyebrow>
                <h2>Tell Us About Your Business</h2>
                <p>
                  Interested in becoming a MAXBEE Pumps dealer? Share your business
                  details, location, and product interests so our team can
                  understand your requirements and discuss potential dealership
                  opportunities.
                </p>
                <a
                  className="dealer-contact-whatsapp"
                  href={createWhatsAppUrl(
                    "Hello MAXBEE PUMPS, I would like to discuss a potential dealership opportunity.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} />
                  Enquire About Dealership on WhatsApp
                </a>
                <SocialLinks className="contact-social-links" />
              </div>
              <ContactForm dealer={dealer} initialProduct={initialProduct} />
            </div>
          </section>
        </>
      )}
    </>
  );
}

function Resources() {
  return (
    <>
      <Meta
        title="Support & resources"
        description="Official MAXBEE support documents have not been supplied. Find honest guidance and next steps."
      />
      <PageHero
        kicker="SUPPORT & RESOURCES"
        title="Useful Guidance, Without Imaginary Downloads"
        text="No official manuals, product sheets, warranty documents or technical downloads have been supplied. This page keeps that status clear."
      />
      <section className="section">
        <div className="container">
          <div className="notice">
            There are currently no official MAXBEE documents available on this
            website. We will not present placeholder files as downloads.
          </div>
          <div style={{ marginTop: 48 }} className="section-head">
            <div>
              <Eyebrow>BEFORE PRODUCT SELECTION</Eyebrow>
              <h2>
                Details Worth Gathering Before You Speak With A Professional
              </h2>
            </div>
            <p>
              These prompts are general planning guidance, not MAXBEE product
              specifications or engineering recommendations.
            </p>
          </div>
          <div className="tile-grid">
            {[
              [
                "01",
                "Source",
                "Where the water is: borewell, open well, tank, sump, surface or another source.",
              ],
              [
                "02",
                "Destination",
                "Where it must go and approximate vertical lift or route, if known.",
              ],
              [
                "03",
                "Use",
                "Approximate volume and pattern of use. “Not sure” is fine.",
              ],
              [
                "04",
                "Power",
                "What supply exists at the installation site, if known.",
              ],
              [
                "05",
                "Site",
                "Indoor, outdoor or well-side conditions and constraints.",
              ],
              [
                "06",
                "Verification",
                "Ask a qualified professional to check the complete installation.",
              ],
            ].map(([n, t, d]) => (
              <div className="tile" key={n}>
                <span className="tile-num">{n} / PREP</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 50 }}>
            <Link className="btn" href="/contact">
              Contact MAXBEE <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <CTA
        title="Need a product document?"
        text="Official product resources are not available yet. You can outline your question in our non-submitting demo form."
        href="/contact"
        label="Open demo enquiry"
      />
    </>
  );
}

function CompanyHistoryTimeline() {
  const timelineRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const milestones = Array.from(
      timeline.querySelectorAll<HTMLElement>(".company-journey-milestone"),
    );
    timeline.classList.add("journey-enhanced");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline.style.setProperty("--journey-progress", "1");
      milestones.forEach((milestone) => milestone.classList.add("is-active"));
      return () => {
        timeline.classList.remove("journey-enhanced");
        milestones.forEach((milestone) =>
          milestone.classList.remove("is-active"),
        );
        timeline.style.removeProperty("--journey-progress");
      };
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = timeline.getBoundingClientRect();
      const viewport = window.innerHeight;
      // Begin as the timeline enters 85% of the viewport and finish when its
      // bottom reaches 88% of the viewport, so every milestone is active while
      // the timeline is still fully on screen.
      const startLine = viewport * 0.85;
      const endLine = viewport * 0.88;
      const range = Math.max(1, rect.height + startLine - endLine);
      const progress = Math.min(
        1,
        Math.max(0, (startLine - rect.top) / range),
      );
      timeline.style.setProperty("--journey-progress", progress.toFixed(4));
      const horizontal = !window.matchMedia("(max-width: 760px)").matches;
      const lineStart = horizontal ? rect.width * 0.08 : 8;
      const lineEnd = horizontal ? rect.width * 0.92 : rect.height - 8;
      const lineLength = Math.max(1, lineEnd - lineStart);
      milestones.forEach((milestone) => {
        const node = milestone.querySelector<HTMLElement>(
          ".company-journey-node",
        );
        if (!node) return;
        const center = horizontal
          ? milestone.offsetLeft + node.offsetLeft + node.offsetWidth / 2
          : milestone.offsetTop + node.offsetTop + node.offsetHeight / 2;
        const threshold = Math.min(
          1,
          Math.max(0, (center - lineStart) / lineLength),
        );
        const active = milestone.classList.contains("is-active");
        if (!active && progress >= threshold - 0.002)
          milestone.classList.add("is-active");
        else if (active && progress < threshold - 0.03)
          milestone.classList.remove("is-active");
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      timeline.classList.remove("journey-enhanced");
      milestones.forEach((milestone) =>
        milestone.classList.remove("is-active"),
      );
      timeline.style.removeProperty("--journey-progress");
    };
  }, []);

  return (
    <section
      className="section company-history-section"
      id="company-history"
      aria-labelledby="company-history-title"
    >
      <div className="container">
        <div className="section-head company-history-heading">
          <div>
            <Eyebrow>OUR JOURNEY</Eyebrow>
            <h2 id="company-history-title">
              From Our Beginning to Building a Better Future
            </h2>
          </div>
          <p>
            A chronological journey through MAXBEE company and dealer network
            milestones.
          </p>
        </div>
        <ol className="company-journey-timeline" ref={timelineRef}>
          {companyHistoryMilestones.map((milestone) => {
            const Icon = milestone.icon;
            return (
              <li className="company-journey-milestone" key={milestone.id}>
                <span className="company-journey-node" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <div className="company-journey-copy">
                  <span className="company-journey-year">{milestone.year}</span>
                  <h3>{milestone.heading}</h3>
                  <p>{milestone.description}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function MissionVisionSection() {
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const rows = Array.from(
      stack.querySelectorAll<HTMLElement>(".mission-vision-row"),
    );
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      rows.forEach((row) => row.classList.add("is-visible"));
      return;
    }
    stack.classList.add("is-enhanced");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    return () => {
      observer.disconnect();
      stack.classList.remove("is-enhanced");
      rows.forEach((row) => row.classList.remove("is-visible"));
    };
  }, []);

  return (
    <section
      className="section about-values-section"
      aria-labelledby="mission-vision-title"
    >
      <div className="container">
        <div className="mission-vision-head">
          <h2 id="mission-vision-title">
            Our Mission <span className="mission-vision-amp">&amp;</span> Vision
          </h2>
        </div>
        <div className="mission-vision-stack" ref={stackRef}>
          <article className="mission-vision-row mission-vision-row--mission">
            <figure className="mission-vision-figure">
              <img
                src="/images/field-irrigation.jpg"
                alt="Water flowing from an irrigation pipe into a field"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <div className="mission-vision-panel">
              <span className="mission-vision-label">Our Mission</span>
              <h3>Pump options for water needs</h3>
              <p>
                The ranges listed on this website include Monoblock Pumps, Open
                Well Pumps, and Submersible Pumps for the applications described
                in the published product information.
              </p>
            </div>
          </article>
          <article className="mission-vision-row mission-vision-row--vision">
            <div className="mission-vision-panel">
              <span className="mission-vision-label">Our Vision</span>
              <h3>A clear next step</h3>
              <p>
                Review the available ranges and published model details, then
                contact MAXBEE to confirm product fit and current availability.
              </p>
            </div>
            <figure className="mission-vision-figure">
              <img
                src="/images/maxbe-hero-industrial-pumps.jpg"
                alt="MAXBEE industrial pump range"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}

function About() {
  useEffect(() => {
    if (window.location.hash !== "#company-history") return;

    // Wait for the route to paint before scrolling so the timeline's
    // scroll-driven milestones animate while the section comes into view.
    const timer = window.setTimeout(() => {
      document.getElementById("company-history")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }, 90);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Meta
        title="About MAXBEE"
        description="Learn about MAXBEE Industries, its Coimbatore beginnings and pump product ranges."
      />
      <PageHero
        kicker="OUR STORY"
        title="About MAXBEE Pumps"
        text="Learn about MAXBEE Industries, its Coimbatore roots, and the pump categories listed on this website."
      />
      <section className="section about-story-section">
        <div className="container about-story-layout">
          <div className="story-copy about-story-copy">
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>
              <span className="about-story-brand-white">MAXBEE Industries</span>{" "}
              — Coimbatore, Since 1992
            </h2>
            <p>
              Established in 1992 in Coimbatore, MAXBEE Industries manufactures
              and supplies the MAXBEE PUMPS brand. The company’s product range
              includes Monoblock Pumps, Open Well Pumps, and Submersible Pumps,
              designed for low-voltage conditions common in rural and semi-urban
              areas.
            </p>
          </div>
        </div>
      </section>
      <CompanyHistoryTimeline />
      <MissionVisionSection />
      <ExploreRangeProcessSection />
    </>
  );
}

function NotFound() {
  return (
    <>
      <Meta
        title="Page not found"
        description="The requested MAXBEE Pumps page could not be found."
      />
      <div className="notfound">
        <div>
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            Page Not Found
          </div>
          <h1>404</h1>
          <p>The requested page could not be found.</p>
          <Link className="btn" href="/">
            Back to home <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </>
  );
}

function Branches() {
  return (
    <>
      <Meta
        title="Our Branches"
        description="MAXBEE Pumps branch network."
      />
      <PageHero
        kicker="MAXBEE Network"
        title="Our Branches"
        text="Explore our MAXBEE branches in Coimbatore and Bangalore."
      />
      <section
        className="section branches-page"
        aria-label="MAXBEE Branch Locations"
      >
        <div className="container branches-page-inner">
          <div className="branches-grid">
            {[
              {
                id: "coimbatore",
                city: "Coimbatore",
                type: "Main Office",
                address: factoryLocation.address,
                phones: factoryLocation.coimbatorePhones,
              },
              {
                id: "bangalore",
                city: "Bangalore",
                type: "Branch",
                address: factoryLocation.bangaloreAddress,
                phones: factoryLocation.bangalorePhones,
              },
            ].map((branch) => (
              <article className="tile branch-card" key={branch.id}>
                <span className="tile-num">{branch.type}</span>
                <h2>{branch.city}</h2>
                <p>{branch.address}</p>
                <p className="branch-card-contact">
                  <span className="branch-card-phones">
                    {branch.phones.map((phone, index) => (
                      <span key={`${branch.id}-${phone.href}`}>
                        {index > 0 && " · "}
                        <a href={phone.href}>
                          {phone.label === "Factory"
                            ? `Factory: ${phone.value}`
                            : phone.value}
                        </a>
                      </span>
                    ))}
                  </span>
                  <span>{factoryLocation.email}</span>
                </p>
                <Link
                  className="text-link"
                  href={`/contact?branch=${branch.id}#branch-${branch.id}`}
                >
                  Contact MAXBEE <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function App() {
  return (
    <>
      <Shell>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/products" component={Products} />
          <Route path="/products/:slug" component={ProductDetail} />
          <Route path="/catalogue" component={Catalogue} />
          <Route path="/applications/agriculture">
            <Application kind="agriculture" />
          </Route>
          <Route path="/applications/domestic">
            <Application kind="domestic" />
          </Route>
          <Route path="/find-a-dealer" component={Branches} />
          <Route path="/our-branches" component={Branches} />
          <Route path="/dealers">
            <Contact dealer />
          </Route>
          <Route path="/about" component={About} />
          <Route path="/contact">
            <Contact />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </Shell>
    </>
  );
}

export default App;
