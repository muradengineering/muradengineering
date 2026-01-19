"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + "/");

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark sticky-top"
      style={{
        background: "rgba(11,18,32,.92)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="container">
        <Link className="navbar-brand fw-bold" href="/">
          Murad Engineering
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-lg-2">
            <li className="nav-item">
              <Link
                href="/services"
                className={`nav-link ${isActive("/services") ? "active" : ""}`}
              >
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href="/projects"
                className={`nav-link ${isActive("/projects") ? "active" : ""}`}
              >
                Projects
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href="/about"
                className={`nav-link ${isActive("/about") ? "active" : ""}`}
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                href="/contact"
                className={`nav-link ${isActive("/contact") ? "active" : ""}`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="d-flex ms-lg-3 gap-2">
            <a className="btn btn-outline-light" href="tel:+1XXXXXXXXXX">
              Call
            </a>

            <Link href="/contact" className="btn btn-primary btn-glow">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
