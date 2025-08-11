import React from "react";
import "./Noticias.css";
import { NoticiasData } from "../../data/NoticiasData";

/**
 * Noticias
 * Props opcional:
 * - items: array con { id, img, fecha, titulo, juego }
 */
export default function Noticias({ items = NoticiasData }) {
  return (
    <section className="news-row" aria-label="Noticias">
      {items.map((n) => (
        <article key={n.id} className="news-card">
          {/* Imagen de la noticia */}
          <div className="news-thumb">
            <img src={n.img} alt={`Imagen de: ${n.titulo}`} loading="lazy" />
          </div>

          {/* Contenedor gris con fecha y título */}
          <div className="news-info">
            <p className="news-date">{n.fecha}</p>
            <h3 className="news-title">{n.titulo}</h3>

            {/* Contenedor gris del nombre del juego */}
            <div className="news-tag">{n.juego}</div>
          </div>
        </article>
      ))}
    </section>
  );
}
