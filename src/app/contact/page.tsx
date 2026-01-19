"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const SERVICES = [
  "Construction",
  "Electrical",
  "Mechanical",
  "Plumbing",
  "Software",
  "Maintenance",
  "General",
];

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<null | "ok" | "err">(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setDone(null);

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");
      (e.currentTarget as HTMLFormElement).reset();
      setDone("ok");
    } catch {
      setDone("err");
    } finally {
      setLoading(false);
    }
  }

  // TODO: replace these with real values
  const phone = "+1XXXXXXXXXX";
  const whatsapp = "+1XXXXXXXXXX";
  const email = "info@muradengineering.com";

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

                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input name="phone" className="form-control" />
                  </div>

                  <div className="col-md-6">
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
                    <textarea name="message" className="form-control" rows={5} required />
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
                        Something went wrong. Please try again.
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>

            {/* Contact info + quick actions */}
            <div className="col-lg-5">
              <div className="card card-soft p-4 p-md-5 mb-4">
                <h5 className="fw-bold mb-3">Quick Actions</h5>

                <div className="d-grid gap-2">
                  <a className="btn btn-success btn-lg" href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}>
                    <FaWhatsapp className="me-2" />
                    WhatsApp
                  </a>
                  <a className="btn btn-outline-dark btn-lg" href={`tel:${phone}`}>
                    <FaPhoneAlt className="me-2" />
                    Call Now
                  </a>
                  <a className="btn btn-outline-primary btn-lg" href={`mailto:${email}`}>
                    <FaEnvelope className="me-2" />
                    Email
                  </a>
                </div>
              </div>

              <div className="card card-soft p-4 p-md-5">
                <h5 className="fw-bold mb-3">Contact Details</h5>
                <div className="text-muted">
                  <div className="mb-2">
                    <span className="fw-semibold text-dark">Email:</span> {email}
                  </div>
                  <div className="mb-2">
                    <span className="fw-semibold text-dark">Phone:</span> {phone}
                  </div>
                  <div className="mb-0">
                    <span className="fw-semibold text-dark">Hours:</span> Mon–Sat, 9AM–6PM
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
