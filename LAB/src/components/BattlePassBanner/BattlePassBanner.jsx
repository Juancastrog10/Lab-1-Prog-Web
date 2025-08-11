import "./BattlePassBanner.css";

export default function BattlePassBanner({
  bgImage = "https://cdn2.unrealengine.com/fortnite-big-bang-battle-pass-footer-bg-1920x1080-d3ca78b9316f.jpg?resize=1&w=1920",
  title = "PASE DE BATALLA",
  ctaLabel = "YA DISPONIBLE",
  ctaHref = "#"
}) {
  return (
    <section
      className="bp-banner"
      style={{ backgroundImage: `url(${bgImage})` }}
      aria-label="Pase de batalla"
    >
      <div className="bp-content">
        <h2 className="bp-title">{title}</h2>
        <a href={ctaHref} className="bp-btn">{ctaLabel}</a>
      </div>
    </section>
  );
}
