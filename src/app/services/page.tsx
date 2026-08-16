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
  FaClipboardList,
} from "react-icons/fa";

const services = [
  {
    title: "Engineering Management & Consulting",
    icon: <FaClipboardList />,
    bullets: [
      "Project planning, budgeting, and scheduling",
      "Vendor & contractor coordination",
      "Technical oversight and quality assurance",
      "Risk management and compliance guidance",
      "Owner’s representative services",
    ],
    cta: "Request consulting",
  },
  {
    title: "Design Management",
    icon: <FaClipboardList />,
    bullets: [
      "End-to-end design project management",
      "Site report, site selections and due diligence analysis",
      "Design team selection, coordination  and permitting support",
      "Design review, quality assurance and compliance",
      "Final inspection and documentation"
    ],
    cta: "Discuss design",
  },
  {
    title: "Construction Management",
    icon: <FaHardHat />,
    bullets: [
      "End-to-end construction project management",
      "Contractor selection & site coordination",
      "Renovation and upgrade oversight",
      "Schedule, cost, and quality control",
      "Final inspection and structured handover",
    ],
    cta: "Discuss construction",
  },
  {
    title: "Electrical Systems Management",
    icon: <FaBolt />,
    bullets: [
      "Electrical scope planning and supervision",
      "Vendor coordination and safety compliance",
      "Panel, lighting, and system oversight",
      "Issue resolution and escalation management",
      "Code compliance and documentation",
    ],
    cta: "Discuss electrical",
  },
  {
    title: "Mechanical & HVAC Management",
    icon: <FaCogs />,
    bullets: [
      "Mechanical system planning and coordination",
      "HVAC lifecycle planning and maintenance",
      "Equipment commissioning oversight",
      "Preventive maintenance strategy",
      "Performance optimization consulting",
    ],
    cta: "Discuss mechanical",
  },
  {
    title: "Plumbing Systems Oversight",
    icon: <FaFaucet />,
    bullets: [
      "Plumbing scope planning and supervision",
      "Leak diagnostics and resolution strategy",
      "Contractor coordination and scheduling",
      "Quality assurance, testing, and sign-off",
      "Residential & commercial systems support",
    ],
    cta: "Discuss plumbing",
  },
  {
    title: "Digital Systems & Process Consulting",
    icon: <FaCode />,
    bullets: [
      "Business process automation consulting",
      "Internal tools and dashboards",
      "System integrations and custom portals",
      "Technical architecture guidance",
      "Scalable, maintainable solutions",
    ],
    cta: "Discuss software",
  },
  {
    title: "Facilities & Asset Management",
    icon: <FaTools />,
    bullets: [
      "Preventive maintenance planning",
      "Vendor and service coordination",
      "Asset lifecycle tracking and reporting",
      "Emergency response management",
      "Single point of accountability",
    ],
    cta: "Discuss maintenance",
  },
];

const steps = [
  {
    title: "Share your goals",
    desc: "Tell us what you’re trying to achieve. Site details, constraints, and timeline help us plan the right approach.",
  },
  {
    title: "Scope & delivery plan",
    desc: "We define scope, align budget, build a schedule, coordinate stakeholders, and lock in expectations before execution.",
  },
  {
    title: "Manage & deliver",
    desc: "We coordinate teams, track progress, ensure quality, and close out with documentation and a structured handover.",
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
            Engineering consulting & project management — from planning and coordination to execution
            across construction, MEP, maintenance, and software.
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

                  <div className="mt-3 d-flex gap-2 flex-wrap">
                    <Link href="/contact" className="btn btn-outline-primary">
                      {s.cta ?? "Request a consultation"}
                    </Link>
                    <Link href="/contact" className="btn btn-primary">
                      Get a Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mini positioning line */}
          <div className="text-center mt-5">
            <p className="text-muted mb-0">
              We don’t just build — we plan, manage, and deliver projects with clarity and accountability.
            </p>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section-pad" style={{ background: "#f8fafc" }}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="fw-bold mb-2">How we work</h2>
            <p className="text-muted mb-0">
              Consulting-first. Clear scope. Tight coordination. Reliable delivery.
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
              Request a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* CTA footer strip */}
      <section className="py-5 border-top">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <div className="fw-bold fs-4">Need help managing a project?</div>
            <div className="text-muted">
              Let’s align on scope, timeline, stakeholders, and a delivery plan.
            </div>
          </div>
          <Link href="/contact" className="btn btn-primary btn-lg btn-glow">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
