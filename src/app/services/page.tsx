import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  FaHardHat,
  FaBolt,
  FaCogs,
  FaFaucet,
  FaCode,
  FaTools,
  FaCheckCircle,
} from "react-icons/fa";

const services = [
  {
    title: "Construction",
    icon: <FaHardHat />,
    bullets: [
      "Residential & commercial construction",
      "Renovations, upgrades, and remodeling",
      "Planning, execution, and site coordination",
      "Quality checks and clean handover",
    ],
  },
  {
    title: "Electrical",
    icon: <FaBolt />,
    bullets: [
      "Wiring, lighting, and installations",
      "Panels, breakers, troubleshooting",
      "Compliance-focused safety practices",
      "Fast response for urgent issues",
    ],
  },
  {
    title: "Mechanical",
    icon: <FaCogs />,
    bullets: [
      "Mechanical system installation & support",
      "HVAC planning and maintenance",
      "Equipment setup and optimization",
      "Preventive maintenance programs",
    ],
  },
  {
    title: "Plumbing",
    icon: <FaFaucet />,
    bullets: [
      "Plumbing installation and repairs",
      "Commercial & residential maintenance",
      "Leak detection and fast fixes",
      "Reliable service and clean finish",
    ],
  },
  {
    title: "Software",
    icon: <FaCode />,
    bullets: [
      "Websites and internal dashboards",
      "Automation and business tools",
      "Custom portals and integrations",
      "Modern, scalable solutions",
    ],
  },
  {
    title: "Maintenance",
    icon: <FaTools />,
    bullets: [
      "On-call maintenance support",
      "Preventive checks and inspections",
      "Repairs and ongoing upgrades",
      "Single partner for multiple needs",
    ],
  },
];

const steps = [
  {
    title: "Share your requirement",
    desc: "Tell us what you need. Photos, site details, and timeline help us estimate accurately.",
  },
  {
    title: "Estimate & plan",
    desc: "We confirm scope, budget, schedule, and safety requirements before starting.",
  },
  {
    title: "Execute & deliver",
    desc: "We deliver quality work with updates, then handover with final checks.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <header className="py-5 border-bottom" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h1 className="fw-bold mb-2">Services</h1>
          <p className="text-muted mb-0">
            End-to-end engineering solutions — construction, MEP, maintenance, and software.
          </p>
        </div>
      </header>

      {/* Services grid */}
      <section className="section-pad">
        <div className="container">
          <div className="row g-4">
            {services.map((s) => (
              <div className="col-md-6 col-lg-4" key={s.title}>
                <div className="card card-soft p-4 h-100">
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-pill fs-5 text-primary">{s.icon}</div>
                    <h5 className="mb-0 fw-bold">{s.title}</h5>
                  </div>

                  <ul className="mt-3 mb-0 text-muted ps-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="mb-2">
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3">
                    <Link href="/contact" className="btn btn-outline-primary">
                      Request this service
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section-pad" style={{ background: "#f8fafc" }}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">How we work</h2>
            <p className="text-muted mb-0">
              Simple process. Clear communication. Reliable delivery.
            </p>
          </div>

          <div className="row g-4">
            {steps.map((st) => (
              <div className="col-md-4" key={st.title}>
                <div className="card card-soft p-4 h-100">
                  <div className="d-flex align-items-start gap-3">
                    <div className="icon-pill text-primary">
                      <FaCheckCircle />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">{st.title}</h5>
                      <p className="text-muted mb-0">{st.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link href="/contact" className="btn btn-primary btn-lg btn-glow">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* CTA footer strip */}
      <section className="py-5 border-top">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <div className="fw-bold fs-4">Need help with a project?</div>
            <div className="text-muted">Let’s discuss scope, timeline, and estimate.</div>
          </div>
          <Link href="/contact" className="btn btn-primary btn-lg btn-glow">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
