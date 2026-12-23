import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Phone, Send } from "lucide-react";
import {
  createMailtoUrl,
  factoryLocation,
  openMailboxCompose,
} from "../data/factory";

const productInterestOptions = [
  "Monoblock Pumps",
  "Open Well Pumps",
  "Submersible Pumps",
  "General Enquiry",
] as const;

type CustomerType = "" | "Customer" | "Dealer";
type EnquiryValues = {
  fullName: string;
  email: string;
  mobileNumber: string;
  enquiryType: CustomerType;
  productInterest: string;
  details: string;
  website: string;
};
type EnquiryField = keyof Omit<EnquiryValues, "website">;
type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const initialValues: EnquiryValues = {
  fullName: "",
  email: "",
  mobileNumber: "",
  enquiryType: "",
  productInterest: "",
  details: "",
  website: "",
};

function validate(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (values.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const mobileDigits = values.mobileNumber.replace(/\D/g, "");
  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = "Enter your mobile number.";
  } else if (mobileDigits.length < 8 || mobileDigits.length > 15) {
    errors.mobileNumber = "Enter a valid mobile number.";
  }
  if (!values.enquiryType) {
    errors.enquiryType = "Select an enquiry type.";
  }
  if (!values.productInterest) {
    errors.productInterest = "Select a product of interest.";
  }
  if (values.details.trim().length < 5) {
    errors.details = "Enter your enquiry message.";
  }
  return errors;
}

export function HomeEnquirySection({
  sectionId = "home-enquiry",
  splitLayout = false,
  homeTwoColumn = false,
}: {
  sectionId?: string;
  splitLayout?: boolean;
  homeTwoColumn?: boolean;
} = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
    mailtoHref?: string;
  } | null>(null);
  const submissionInFlight = useRef(false);

  const productLabel = values.productInterest;

  const update = (field: keyof EnquiryValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (field !== "website") {
      setErrors((current) => ({
        ...current,
        [field]: undefined,
      }));
    }
    setStatus(null);
  };

  const buildMailtoHref = () => {
    const subject = productLabel
      ? `New Product Enquiry: ${productLabel} – MAXBEE Pumps`
      : "New Product Enquiry – MAXBEE Pumps";
    const body = [
      `Name: ${values.fullName.trim()}`,
      `Email: ${values.email.trim()}`,
      `Mobile Number: ${values.mobileNumber.trim()}`,
      `Enquiry Type: ${values.enquiryType}`,
      productLabel ? `Product Interest: ${productLabel}` : "",
      "",
      values.details.trim(),
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${factoryLocation.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submissionInFlight.current) return;
    if (values.website.trim()) return;
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus(null);
    if (Object.keys(nextErrors).length) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: "error",
        message: `Email service is not configured. Please try again later or email ${factoryLocation.email}.`,
        mailtoHref: buildMailtoHref(),
      });
      return;
    }

    submissionInFlight.current = true;
    setSubmitting(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          full_name: values.fullName.trim(),
          user_email: values.email.trim(),
          mobile_number: values.mobileNumber.trim(),
          customer_type: values.enquiryType,
          product_interest: productLabel,
          enquiry_message: values.details.trim(),
          to_email: factoryLocation.email,
          reply_to: values.email.trim(),
        },
        { publicKey },
      );

      setValues(initialValues);
      setErrors({});
      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been submitted successfully. Our team will contact you soon.",
      });
    } catch (error) {
      const errorText =
        typeof error === "object" &&
        error !== null &&
        "text" in error &&
        typeof (error as { text?: unknown }).text === "string"
          ? (error as { text: string }).text
          : error instanceof Error
            ? error.message
            : "";
      setStatus({
        type: "error",
        message: errorText
          ? `We could not send your enquiry (${errorText}). Please try again or email ${factoryLocation.email}.`
          : `We could not send your enquiry. Please try again or email ${factoryLocation.email}.`,
        mailtoHref: buildMailtoHref(),
      });
    } finally {
      submissionInFlight.current = false;
      setSubmitting(false);
    }
  };

  const fieldError = (field: EnquiryField) => errors[field];

  return (
    <section
      className={`section home-enquiry-section${splitLayout ? " home-enquiry-section--split" : ""}${homeTwoColumn ? " home-enquiry-section--home-split" : ""}`}
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
    >
      <div
        className={`container home-enquiry-layout${splitLayout ? " home-enquiry-layout--split" : ""}${homeTwoColumn ? " home-enquiry-layout--home-split" : ""}`}
      >
        {homeTwoColumn && !splitLayout && (
          <div className="home-enquiry-title-col">
            <h2 id={`${sectionId}-heading`} className="home-enquiry-split-title">
              Send An <span>Enquiry</span>
            </h2>
          </div>
        )}
        <div className="home-enquiry-card">
          <div className="home-enquiry-card-heading">
            <div className="home-enquiry-card-title">
              <span className="home-enquiry-card-icon">
                <Send size={18} aria-hidden="true" />
              </span>
              <div>
                {!(homeTwoColumn && !splitLayout) && (
                  <h2 id={`${sectionId}-heading`}>Send An Enquiry</h2>
                )}
                <p>Tell us what you need and our team will be in touch.</p>
              </div>
            </div>
            {homeTwoColumn && !splitLayout && (
              <a
                href="tel:9245104596"
                className="home-enquiry-phone-link"
                aria-label="Call MAXBEE Pumps at 9245104596"
              >
                <Phone size={15} aria-hidden="true" />
                <span>9245104596</span>
              </a>
            )}
          </div>
          <form onSubmit={submit} noValidate>
            <div className="home-enquiry-field">
              <label htmlFor="home-enquiry-name">
                Full Name <span>*</span>
              </label>
              <input
                id="home-enquiry-name"
                name="fullName"
                autoComplete="name"
                maxLength={100}
                placeholder="Enter your full name"
                value={values.fullName}
                onChange={(event) => update("fullName", event.target.value)}
                aria-invalid={!!fieldError("fullName")}
                aria-describedby={
                  fieldError("fullName") ? "home-enquiry-name-error" : undefined
                }
              />
              {fieldError("fullName") && (
                <small id="home-enquiry-name-error" className="home-enquiry-error">
                  {fieldError("fullName")}
                </small>
              )}
            </div>

            <div className="home-enquiry-field">
              <label htmlFor="home-enquiry-email">
                Email Address <span>*</span>
              </label>
              <input
                id="home-enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                placeholder="Enter your email address"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={!!fieldError("email")}
                aria-describedby={
                  fieldError("email") ? "home-enquiry-email-error" : undefined
                }
              />
              {fieldError("email") && (
                <small
                  id="home-enquiry-email-error"
                  className="home-enquiry-error"
                >
                  {fieldError("email")}
                </small>
              )}
            </div>

            <div className="home-enquiry-field">
              <label htmlFor="home-enquiry-mobile">
                Mobile Number <span>*</span>
              </label>
              <input
                id="home-enquiry-mobile"
                name="mobileNumber"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={20}
                placeholder="Enter your mobile number"
                value={values.mobileNumber}
                onChange={(event) => update("mobileNumber", event.target.value)}
                aria-invalid={!!fieldError("mobileNumber")}
                aria-describedby={
                  fieldError("mobileNumber")
                    ? "home-enquiry-mobile-error"
                    : undefined
                }
              />
              {fieldError("mobileNumber") && (
                <small
                  id="home-enquiry-mobile-error"
                  className="home-enquiry-error"
                >
                  {fieldError("mobileNumber")}
                </small>
              )}
            </div>

            <div className="home-enquiry-field">
              <label htmlFor="home-enquiry-type">
                Enquiry Type <span>*</span>
              </label>
              <select
                id="home-enquiry-type"
                name="enquiryType"
                value={values.enquiryType}
                data-empty={values.enquiryType === "" ? "true" : "false"}
                onChange={(event) => update("enquiryType", event.target.value)}
                aria-invalid={!!fieldError("enquiryType")}
                aria-describedby={
                  fieldError("enquiryType")
                    ? "home-enquiry-type-error"
                    : undefined
                }
              >
                <option value="" disabled hidden>
                  Select Enquiry Type
                </option>
                <option value="Customer">Customer</option>
                <option value="Dealer">Dealer</option>
              </select>
              {fieldError("enquiryType") && (
                <small
                  id="home-enquiry-type-error"
                  className="home-enquiry-error"
                >
                  {fieldError("enquiryType")}
                </small>
              )}
            </div>

            <div className="home-enquiry-field home-enquiry-field--wide">
              <label htmlFor="home-enquiry-product">
                Product Interest <span>*</span>
              </label>
              <select
                id="home-enquiry-product"
                name="productInterest"
                value={values.productInterest}
                data-empty={values.productInterest === "" ? "true" : "false"}
                onChange={(event) =>
                  update("productInterest", event.target.value)
                }
                aria-invalid={!!fieldError("productInterest")}
                aria-describedby={
                  fieldError("productInterest")
                    ? "home-enquiry-product-error"
                    : undefined
                }
              >
                <option value="" disabled hidden>
                  Select a Product
                </option>
                {productInterestOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {fieldError("productInterest") && (
                <small
                  id="home-enquiry-product-error"
                  className="home-enquiry-error"
                >
                  {fieldError("productInterest")}
                </small>
              )}
            </div>

            <div className="home-enquiry-field home-enquiry-field--wide">
              <label htmlFor="home-enquiry-details">
                Enquiry Message <span>*</span>
              </label>
              <textarea
                id="home-enquiry-details"
                name="details"
                rows={5}
                maxLength={5000}
                placeholder={
                  productLabel
                    ? `I'm interested in ${productLabel}. Please share technical details and availability.`
                    : "Tell us about your product requirements or enquiry..."
                }
                value={values.details}
                onChange={(event) => update("details", event.target.value)}
                aria-invalid={!!fieldError("details")}
                aria-describedby={
                  fieldError("details")
                    ? "home-enquiry-details-error"
                    : undefined
                }
              />
              {fieldError("details") && (
                <small
                  id="home-enquiry-details-error"
                  className="home-enquiry-error"
                >
                  {fieldError("details")}
                </small>
              )}
            </div>

            <div className="home-enquiry-honeypot" aria-hidden="true">
              <label htmlFor="home-enquiry-website">
                Leave this field empty
              </label>
              <input
                id="home-enquiry-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => update("website", event.target.value)}
              />
            </div>

            {status && (
              <p
                className={`home-enquiry-status home-enquiry-status--${status.type}`}
                role="status"
              >
                {status.message}{" "}
                {status.mailtoHref && (
                  <a href={status.mailtoHref} style={{ textDecoration: "underline" }}>
                    Send via Email App
                  </a>
                )}
              </p>
            )}
            <button
              className="btn home-enquiry-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Sending Enquiry…" : "Submit Enquiry"}
              <Send size={16} aria-hidden="true" />
            </button>
            <p className="home-enquiry-required-note">
              Fields marked <span>*</span> are required.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
