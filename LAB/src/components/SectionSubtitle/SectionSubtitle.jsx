import React from "react";
import "./SectionSubtitle.css";

/**
 * SectionSubtitle
 * Props:
 * - text: string (contenido del título)
 * - as: "h1" | "h2" | "h3" | ... (etiqueta HTML, opcional, por defecto "h2")
 * - fullBleed: boolean (faja a ancho completo con fondo oscuro, por defecto true)
 */
export default function SectionSubtitle({ text = "Subtitulo de sección", as = "h2", fullBleed = true }) {
  const Tag = as;
  return (
    <section className={`st-wrap ${fullBleed ? "st-full" : ""}`}>
      <div className="st-container">
        <Tag className="subt-title">{text}</Tag>
      </div>
    </section>
  );
}
