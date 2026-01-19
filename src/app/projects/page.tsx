"use client";

import Navbar from "@/components/Navbar";
import { useMemo, useState } from "react";
import Image from "next/image";
import { PROJECTS, ProjectCategory } from "@/lib/projects";

const categories: ProjectCategory[] = [
  "All",
  "Construction",
  "Electrical",
  "Mechanical",
  "Plumbing",
  "Software",
];

export default function ProjectsPage() {
  const [active, setActive] = useState<ProjectCategory>("All");
  const [open, setOpen] = useState<string | null>(null);

  const items = useMemo(() => {
    if (active === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === active);
  }, [active]);

  const current = open ? PROJECTS.find((p) => p.id === open) : null;

  return (
    <>
      <Navbar />

      <header className="py-5 border-bottom" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h1 className="fw-bold mb-2">Project Gallery</h1>
          <p className="text-muted mb-0">
            A selection of our recent work across engineering services.
          </p>
        </div>
      </header>

      <section className="section-pad">
        <div className="container">
          <div className="d-flex flex-wrap gap-2 mb-4">
            {categories.map((c) => (
              <button
                key={c}
                className={`btn ${
                  active === c ? "btn-primary" : "btn-outline-primary"
                }`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {items.map((p) => (
              <div className="col-sm-6 col-lg-4" key={p.id}>
                <button
                  className="w-100 text-start p-0 border-0 bg-transparent"
                  onClick={() => setOpen(p.id)}
                >
                  <div className="card card-soft overflow-hidden">
                    <div style={{ position: "relative", height: 240 }}>
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        style={{ objectFit: "cover" }}
                        sizes="(max-width: 992px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-3">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <div>
                          <div className="fw-semibold">{p.title}</div>
                          <div className="text-muted small">
                            {p.location ? p.location : "—"}{" "}
                            {p.year ? `• ${p.year}` : ""}
                          </div>
                        </div>
                        <span className="badge text-bg-light border">
                          {p.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {items.length === 0 && (
            <div className="text-muted mt-4">No projects in this category yet.</div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {current && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,.65)" }}
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0" style={{ borderRadius: 16 }}>
              <div className="modal-header">
                <div>
                  <div className="fw-bold">{current.title}</div>
                  <div className="text-muted small">
                    {current.category}
                    {current.location ? ` • ${current.location}` : ""}
                    {current.year ? ` • ${current.year}` : ""}
                  </div>
                </div>
                <button className="btn-close" onClick={() => setOpen(null)} />
              </div>

              <div className="modal-body p-0">
                <div style={{ position: "relative", height: 520 }}>
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 992px) 100vw, 900px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
