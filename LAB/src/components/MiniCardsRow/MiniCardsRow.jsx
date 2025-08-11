import React from "react";
import "./MiniCardsRow.css";
import { MiniCardsRowData } from "../../data/MiniCardsRowData.js";

export default function MiniCardsRow({ games = MiniCardsRowData }) {
  return (
    <section className="mini-row" aria-label="Modos populares">
      {games.map((g) => (
        <article key={g.id} className="mini-card">
          <div
            className="mini-card__thumb"
            style={{ backgroundImage: `url(${g.img})` }}
            role="img"
            aria-label={`Imagen de ${g.title}`}
          />
          <div className="mini-card__info">
            <h3 className="mini-card__title">{g.title}</h3>

            <div className="mini-card__meta">
              <UsersIcon />
              <span className="mini-card__count">{g.users}</span>
            </div>

            <span className="mini-card__badge">{g.rating}</span>
          </div>
        </article>
      ))}
    </section>
  );
}

function UsersIcon() {
  return (
    <svg
      className="mini-card__icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M16 11a4 4 0 10-3.999-4A4.004 4.004 0 0016 11zm-8 0a4 4 0 10-4-4 4.004 4.004 0 004 4zm0 2c-3.315 0-8 1.665-8 4.98V21h10.05A6.96 6.96 0 018 13zm8 0a6.999 6.999 0 00-5.657 2.828A8.49 8.49 0 0116 18c2.73 0 5.13.914 6 2v-2.02C22 14.665 19.315 13 16 13z"
      />
    </svg>
  );
}
