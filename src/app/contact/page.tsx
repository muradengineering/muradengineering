"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";
import { FaCheckCircle, FaClipboardList, FaClock, FaShieldAlt } from "react-icons/fa";

const SERVICES = [
  "Engineering Management & Consulting",
  "Construction Management",
  "Electrical Systems Management",
  "Mechanical & HVAC Management",
  "Plumbing Systems Oversight",
  "Facilities & Asset Management",
  "Digital Systems & Process Consulting",
  "General",
];

const CHECKLIST = [
  "Project type (consulting / construction / MEP / software)",
  "Location or site details (if applicable)",
  "Timeline and any deadlines",
  "Budget range (rough estimate is okay)",
  "Photos, drawings, or scope docs (optional)",
];

const NEXT_STEPS = [
  {
    title: "We review your request",
    desc: "We’ll review your scope and follow up by email if we need clarification.",
    icon: <FaClipboardList />,
  },
  {
    title: "You get a plan",
    desc: "We propose an approach, timeline, and estimate — focused on outcomes and risk reduction.",
    icon: <FaShieldAlt />,
  },
  {
    title: "Kickoff & delivery",
    desc: "Once aligned, we coordinate stakeholders and deliver with clear updates until closeout.",
    icon: <FaClock />,
  },
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<null | "ok" | "err">(null);
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setDone(null);
    setErrorMsg("");

    // ✅ capture the form element BEFORE any await
    const formEl = e.currentTarget;

    // ✅ build payload from the captured form
    const form = new FormData(formEl);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // ✅ always try to parse response (even on 200) so we can trust "success"
      const data: any = await res.json().catch(() => ({}));

      if (!res.ok || data?.success === false) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      // ✅ reset form safely using captured reference
      formEl.reset();
      setDone("ok");
    } catch (err: any) {
      console.error("Submit UI error:", err);
      setErrorMsg(err?.message || "Something went wrong. Please try again.");
      setDone("err");
    } finally {
      setLoading(false);
    }
  }

  const email = "muradengineering26@gmail.com";

  return (
    <>
      <Navbar />

      <header className="py-5 border-bottom" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h1 className="fw-bold mb-2">Contact</h1>
          <p className="text-muted mb-0">
            Tell us about your project — we’ll respond as soon as possible.
          </p>
        </div>
      </header>

      <section className="section-pad">
        <div className="container">
          <div className="row g-4">
            {/* Form */}
            <div className="col-lg-7">
              <div className="card card-soft p-4 p-md-5">
                <h4 className="fw-bold mb-1">Request a Quote</h4>
                <div className="text-muted mb-4">
                  Share details and we’ll get back to you.
                </div>

                <form onSubmit={onSubmit} className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name *</label>
                    <input name="name" className="form-control" required />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input name="email" type="email" className="form-control" required />
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Service</label>
                    <select name="service" className="form-select" defaultValue="General">
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Message *</label>
                    <textarea
                      name="message"
                      className="form-control"
                      rows={5}
                      required
                      placeholder="Tell us what you’re trying to achieve, your timeline, and any constraints…"
                    />
                  </div>

                  <div className="col-12 d-grid">
                    <button className="btn btn-primary btn-glow btn-lg" disabled={loading}>
                      {loading ? "Sending..." : "Send Request"}
                    </button>
                  </div>

                  {done === "ok" && (
                    <div className="col-12">
                      <div className="alert alert-success mb-0">
                        Submitted! We’ll contact you shortly.
                      </div>
                    </div>
                  )}

                  {done === "err" && (
                    <div className="col-12">
                      <div className="alert alert-danger mb-0">
                        {errorMsg || "Something went wrong. Please try again."}
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Right column */}
            <div className="col-lg-5">
              <div className="card card-soft p-4 p-md-5 mb-4">
                <h5 className="fw-bold mb-2">To get an accurate estimate, include:</h5>
                <ul className="text-muted mb-0 ps-3">
                  {CHECKLIST.map((x) => (
                    <li key={x} className="mb-2">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card card-soft p-4 p-md-5 mb-4">
                <h5 className="fw-bold mb-3">What happens next</h5>
                <div className="d-flex flex-column gap-3">
                  {NEXT_STEPS.map((s) => (
                    <div key={s.title} className="d-flex gap-3 align-items-start">
                      <div className="icon-pill text-primary">
                        <FaCheckCircle />
                      </div>
                      <div>
                        <div className="fw-semibold">{s.title}</div>
                        <div className="text-muted small">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card card-soft p-4 p-md-5">
                <h5 className="fw-bold mb-3">Contact Details</h5>
                <div className="text-muted">
                  <div className="mb-2">
                    <span className="fw-semibold text-dark">Email:</span> {email}
                  </div>
                  <div className="mb-0">
                    <span className="fw-semibold text-dark">Hours:</span> Mon–Sat, 9AM–6PM
                  </div>
                </div>

                <hr className="my-3" />

                <div className="text-muted small">
                  We focus on engineering consulting and management — planning, coordination, and
                  technical oversight — with execution support as needed.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
