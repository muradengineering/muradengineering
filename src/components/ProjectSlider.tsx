"use client";

import Image from "next/image";

export type Slide = {
  src: string;   // "/projects/xyz.jpg"
  title?: string;
  subtitle?: string;
};

export default function ProjectSlider({
  id = "projectCarousel",
  slides,
}: {
  id?: string;
  slides: Slide[];
}) {
  if (!slides?.length) return null;

  return (
    <div className="card card-soft overflow-hidden">
      <div
        id={id}
        className="carousel slide"
        data-bs-ride="carousel"
        data-bs-interval="4500"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              data-bs-target={`#${id}`}
              data-bs-slide-to={idx}
              className={idx === 0 ? "active" : ""}
              aria-current={idx === 0 ? "true" : undefined}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Slides */}
        <div className="carousel-inner">
          {slides.map((s, idx) => (
            <div
              key={s.src + idx}
              className={`carousel-item ${idx === 0 ? "active" : ""}`}
            >
              <div style={{ position: "relative", height: 420 }}>
                <Image
                  src={s.src}
                  alt={s.title ?? "Project image"}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 992px) 100vw, 900px"
                  style={{ objectFit: "cover" }}
                />
              </div>

              {(s.title || s.subtitle) && (
                <div className="carousel-caption text-start">
                  <div className="p-3 rounded-4 bg-dark bg-opacity-50 d-inline-block">
                    {s.title && <h5 className="mb-1 fw-bold">{s.title}</h5>}
                    {s.subtitle && (
                      <div className="small text-white-50">{s.subtitle}</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target={`#${id}`}
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target={`#${id}`}
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}
