import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <header className="py-5 border-bottom" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h1 className="fw-bold mb-2">About Murad Engineering</h1>
          <p className="text-muted mb-0">
            Engineering solutions across construction, MEP, maintenance, and software —
            delivered with quality, safety, and clear communication.
          </p>
        </div>
      </header>

      <section className="section-pad">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card card-soft p-4 p-md-5 h-100">
                <h3 className="fw-bold mb-3">Who we are</h3>
                <p className="text-muted mb-0">
                  Murad Engineering is a multi-discipline team providing end-to-end
                  support for residential and commercial projects — from planning to
                  execution. We handle construction, electrical, mechanical, plumbing,
                  maintenance, and software solutions under one roof.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card card-soft p-4 p-md-5 h-100">
                <h3 className="fw-bold mb-3">What we value</h3>
                <ul className="text-muted mb-0">
                  <li className="mb-2">Clear communication and honest estimates</li>
                  <li className="mb-2">Safety-first practices</li>
                  <li className="mb-2">On-time delivery with quality</li>
                  <li>One partner for multiple engineering needs</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-1">
            <div className="col-lg-4">
              <div className="card card-soft p-4 h-100">
                <h5 className="fw-bold mb-2">Mission</h5>
                <p className="text-muted mb-0">
                  Deliver high-quality engineering services that keep projects on time,
                  on budget, and built to last.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card card-soft p-4 h-100">
                <h5 className="fw-bold mb-2">Vision</h5>
                <p className="text-muted mb-0">
                  Become the trusted go-to engineering partner for businesses and
                  homeowners through reliable multi-service solutions.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="card card-soft p-4 h-100">
                <h5 className="fw-bold mb-2">Values</h5>
                <p className="text-muted mb-0">
                  Quality, ownership, transparency, and professionalism.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 text-center">
            <a className="btn btn-primary btn-lg btn-glow" href="/contact">
              Request a Quote
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
