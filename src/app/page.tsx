import Navbar from "@/components/Navbar";
import { FaHardHat, FaBolt, FaCogs, FaCode, FaFaucet, FaTools } from "react-icons/fa";
import ProjectSlider from "@/components/ProjectSlider";


const services = [
  { title: "Construction", desc: "Residential & commercial construction, renovations, and project execution.", icon: <FaHardHat /> },
  { title: "Electrical", desc: "Installations, troubleshooting, panels, and compliant wiring solutions.", icon: <FaBolt /> },
  { title: "Mechanical", desc: "Mechanical systems planning, setup, maintenance, and optimization.", icon: <FaCogs /> },
  { title: "Software", desc: "Web apps, automation, and custom software to power your business.", icon: <FaCode /> },
  { title: "Plumbing", desc: "Plumbing installation, repairs, and reliable maintenance services.", icon: <FaFaucet /> },
  { title: "Maintenance", desc: "Preventive maintenance & on-call support for ongoing operations.", icon: <FaTools /> },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <header className="hero">
        <div className="container section-pad">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="badge hero-badge rounded-pill px-3 py-2 mb-3">
                End-to-end Engineering Solutions
              </span>

              <h1 className="display-5 fw-bold lh-1">
                Build. Power. Maintain. <span className="text-primary">Deliver.</span>
              </h1>

              <p className="lead text-white-50 mt-3">
                Murad Engineering provides construction, mechanical, electrical, plumbing, and software solutions —
                from planning to execution — with quality, safety, and clear communication.
              </p>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <a className="btn btn-primary btn-lg btn-glow" href="/contact">Request a Quote</a>
                <a className="btn btn-outline-light btn-lg" href="/services">Explore Services</a>
              </div>

              <div className="d-flex gap-4 mt-4 text-white-50 small">
                <div><span className="fw-semibold text-white">Fast Response</span><br />On-time updates</div>
                <div><span className="fw-semibold text-white">Trusted Quality</span><br />Professional team</div>
                <div><span className="fw-semibold text-white">End-to-End</span><br />One partner</div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card card-soft p-4">
                <h5 className="fw-bold mb-3">Get a quick estimate</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Your Name</label>
                    <input className="form-control" placeholder="John Doe" />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input className="form-control" placeholder="+1 (___) ___-____" />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Service</label>
                    <select className="form-select">
                      <option>Construction</option>
                      <option>Electrical</option>
                      <option>Mechanical</option>
                      <option>Plumbing</option>
                      <option>Software</option>
                      <option>Maintenance</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Project details</label>
                    <textarea className="form-control" rows={3} placeholder="Tell us what you need..." />
                  </div>
                  <div className="col-12 d-grid">
                    <a className="btn btn-primary btn-glow" href="/contact">Submit request</a>
                  </div>
                  <div className="col-12 text-muted small">
                    We’ll reply ASAP. Your info stays private.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      <section className="section-pad">
        <div className="container">
          <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-4">
            <div>
              <h2 className="fw-bold mb-1">Services</h2>
              <p className="text-muted mb-0">All-in-one engineering support for projects big and small.</p>
            </div>
            <a className="btn btn-outline-primary" href="/services">View all</a>
          </div>

          <div className="row g-4">
            {services.map((s) => (
              <div className="col-md-6 col-lg-4" key={s.title}>
                <div className="card card-soft h-100 p-4">
                  <div className="d-flex align-items-center gap-3">
                    <div className="icon-pill fs-5 text-primary">{s.icon}</div>
                    <h5 className="mb-0 fw-bold">{s.title}</h5>
                  </div>
                  <p className="text-muted mt-3 mb-0">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background: "#f8fafc" }}>
  <div className="container">
    <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-4">
      <div>
        <h2 className="fw-bold mb-1">Recent Projects</h2>
        <p className="text-muted mb-0">
          A quick look at some of our recent work.
        </p>
      </div>
      <a className="btn btn-outline-primary" href="/projects">
        View full gallery
      </a>
    </div>

    <ProjectSlider
  id="homeProjects"
  slides={[
    {
      src: "/projects/sliderImages/slider-1.jpg",
      title: "Construction Projects",
      subtitle: "End-to-end execution",
    },
    {
      src: "/projects/sliderImages/slider-2.jpg",
      title: "Electrical Works",
      subtitle: "Panels, wiring & upgrades",
    },
    {
      src: "/projects/sliderImages/slider-3.jpg",
      title: "Mechanical Systems",
      subtitle: "HVAC & industrial solutions",
    },
    {
      src: "/projects/sliderImages/slider-4.jpg",
      title: "Plumbing Services",
      subtitle: "Commercial & maintenance",
    },
    {
      src: "/projects/sliderImages/slider-5.jpg",
      title: "Software Solutions",
      subtitle: "Web apps & automation",
    },
  ]}
/>

  </div>
</section>


      <footer className="py-5 border-top">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="fw-bold">Murad Engineering</div>
              <div className="text-muted mt-2">
                Engineering solutions across construction, MEP, and software.
              </div>
            </div>
            <div className="col-md-3">
              <div className="fw-semibold mb-2">Company</div>
              <a className="d-block text-decoration-none text-muted" href="/about">About</a>
              <a className="d-block text-decoration-none text-muted" href="/projects">Projects</a>
              <a className="d-block text-decoration-none text-muted" href="/contact">Contact</a>
            </div>
            <div className="col-md-3">
              <div className="fw-semibold mb-2">Get in touch</div>
              <a className="d-block text-decoration-none text-muted" href="mailto:info@muradengineering.com">info@muradengineering.com</a>
              <a className="d-block text-decoration-none text-muted" href="tel:+1XXXXXXXXXX">+1 (XXX) XXX-XXXX</a>
            </div>
          </div>
          <div className="text-muted small mt-4">© {new Date().getFullYear()} Murad Engineering. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}
