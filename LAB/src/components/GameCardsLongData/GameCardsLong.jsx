import React from "react";
import "./GameCardsLong.css";
import { GameCardsLongData } from "../../data/GameCardsLongData";

/**
 * GameCardsLong
 * Props (opcionales):
 * - items: array con { id, img, alt }
 */
export default function GameCardsLong({ items = GameCardsLongData }) {
  return (
    <section className="gcl-row" aria-label="Promos largas">
      {items.map((card) => (
        <article key={card.id} className="gcl-card">
          <img
            src={card.img}
            alt={card.alt}
            className="gcl-img"
            loading="lazy"
          />
        </article>
      ))}
    </section>
  );
}
