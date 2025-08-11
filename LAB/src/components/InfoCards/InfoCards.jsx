import "./InfoCards.css";
import InfoCardsData from "../../data/InfoCardsData";

export default function InfoCards({ items = InfoCardsData }) {
  return (
    <section className="info-cards-grid" aria-label="Información destacada">
      {items.map((card) => (
        <article
          key={card.id}
          className="info-card"
          style={{ backgroundImage: `url(${card.image})` }}
        >
          <div className="info-card-overlay">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
            <a href={card.linkUrl} className="info-card-link">
              {card.linkText}
            </a>
          </div>
        </article>
      ))}
    </section>
  );
}
