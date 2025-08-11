import "./TodasCategorias.css";
import TodasCategoriasData from "../../data/TodasCategoriasData.js";

export default function TodasCategorias({ items = TodasCategoriasData }) {
  return (
    <section className="cats-grid" aria-label="Todas las categorías">
      {items.map((c) => (
        <article key={c.id} className="cat-card">
          <span className="cat-text">{c.title}</span>
        </article>
      ))}
    </section>
  );
}
