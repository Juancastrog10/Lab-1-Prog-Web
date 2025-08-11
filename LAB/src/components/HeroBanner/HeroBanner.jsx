import './HeroBanner.css';

function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-overlay">
        <img
          src="https://cdn2.unrealengine.com/fneco-37-00-inflation-shop-webcarousel-logo-1200x416-912x244-1a431dd92a2f.png?resize=1&w=1920"
          alt="Fortnite x Power Rangers"
          className="hero-logo"
        />
        <p className="hero-text">
          ¡Los Power Rangers ya están en la tienda de objetos!
        </p>
        <button className="hero-button">IR A LA TIENDA DE OBJETOS</button>
      </div>
    </section>
  );
}

export default HeroBanner;
