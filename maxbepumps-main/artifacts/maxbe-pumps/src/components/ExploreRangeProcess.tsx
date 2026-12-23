import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  ClipboardList,
  Layers,
  PhoneCall,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Define your need",
    description:
      "Note your water source, intended use and delivery requirement.",
    Icon: ClipboardList,
    circleSide: "right" as const,
  },
  {
    number: "02",
    title: "Compare ranges",
    description:
      "Browse the listed categories and published model information.",
    Icon: Layers,
    circleSide: "left" as const,
  },
  {
    number: "03",
    title: "Confirm product fit",
    description:
      "Ask MAXBEE to verify technical details for your application.",
    Icon: BadgeCheck,
    circleSide: "right" as const,
  },
  {
    number: "04",
    title: "Check availability",
    description:
      "Contact MAXBEE directly for current availability and dealer details.",
    Icon: PhoneCall,
    circleSide: "left" as const,
  },
];

const PATH_OFFSETS = [100, 94, 66.7, 33.3, 0] as const;
const MOBILE_PROGRESS = [0, 0.14, 0.44, 0.74, 1] as const;

export function ExploreRangeProcessSection() {
  const flowRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setActiveStep(processSteps.length);
      return;
    }

    let rafId = 0;

    const updateActiveStep = () => {
      rafId = 0;
      const triggerY = window.innerHeight * 0.68;
      let nextActive = 0;

      stepRefs.current.forEach((stepEl, index) => {
        if (!stepEl) return;
        const rect = stepEl.getBoundingClientRect();
        if (rect.top <= triggerY) {
          nextActive = index + 1;
        }
      });

      setActiveStep((prev) => (prev === nextActive ? prev : nextActive));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveStep);
      }
    };

    updateActiveStep();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const strokeDashoffset = PATH_OFFSETS[activeStep] ?? 100;
  const mobileProgress = MOBILE_PROGRESS[activeStep] ?? 0;

  return (
    <section
      className="section about-standard-section process-infographic-section"
      aria-labelledby="process-section-title"
    >
      <div className="container section-head process-infographic-head">
        <div>
          <span className="eyebrow">Our Process</span>
          <h2 id="process-section-title">How to Explore the Range</h2>
        </div>
        <p>
          A practical path from your water requirement to a product enquiry.
        </p>
      </div>

      <div className="container process-flow" ref={flowRef}>
        {/* Thick curved MAXBEE red gradient ribbon wrapping each circular icon disc */}
        <svg
          className="process-pathway-svg"
          viewBox="0 0 820 960"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="maxbeeProcessGradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#C8102E" />
              <stop offset="100%" stopColor="#C8102E" />
            </linearGradient>
            <filter
              id="maxbeeProcessGlow"
              x="-12%"
              y="-6%"
              width="124%"
              height="112%"
            >
              <feDropShadow
                dx="0"
                dy="14"
                stdDeviation="14"
                floodColor="#9d1520"
                floodOpacity="0.22"
              />
            </filter>
          </defs>

          {/* Subtle light-grey base ribbon */}
          <path
            className="process-pathway-track"
            d="M 615 120 C 615 240, 205 240, 205 360 C 205 480, 615 480, 615 600 C 615 720, 205 720, 205 840"
            fill="none"
          />

          {/* Scroll-synchronized MAXBEE red gradient ribbon */}
          <path
            className="process-pathway-line"
            d="M 615 120 C 615 240, 205 240, 205 360 C 205 480, 615 480, 615 600 C 615 720, 205 720, 205 840"
            fill="none"
            pathLength="100"
            stroke="url(#maxbeeProcessGradient)"
            filter="url(#maxbeeProcessGlow)"
            style={{ strokeDashoffset }}
          />
        </svg>

        <ol
          className="process-flow-list"
          style={
            {
              "--process-progress": mobileProgress,
            } as React.CSSProperties
          }
        >
          {processSteps.map(
            ({ number, title, description, Icon, circleSide }, idx) => {
              const stepNumber = idx + 1;
              const isActive = activeStep >= stepNumber;
              const isCurrent = activeStep === stepNumber;
              return (
                <li
                  key={title}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`process-flow-step process-flow-step--circle-${circleSide}${isActive ? " is-active" : ""}${isCurrent ? " is-current" : ""}`}
                >
                  <div className="process-step-copy">
                    <span className="process-step-num" aria-hidden="true">
                      STEP {number}
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>

                  <div className="process-step-node">
                    <div className="process-circle-card" aria-hidden="true">
                      <div className="process-circle-icon">
                        <Icon size={40} strokeWidth={1.75} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            },
          )}
        </ol>
      </div>
    </section>
  );
}
