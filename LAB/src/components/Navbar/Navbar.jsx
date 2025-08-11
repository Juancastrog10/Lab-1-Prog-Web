import React from "react";
import "./Navbar.css";

export default function Navbar() {
  const links = ["Descubrir", "Mi biblioteca", "Más"];

  return (
    <header className="fn-navbar">
      <div className="fn-navbar-container">
        {/* Logo Epic Games */}
        <div className="fn-navbar-left">
          <a href="#" className="fn-epic-logo">EPIC</a>
          <span className="fn-divider" />
          {/* Logo Fortnite como imagen */}
          <a href="#" className="fn-fortnite-logo">
            <img
              src="https://cms-assets.unrealengine.com/AVzjeqAbLRKi3W5jq0CAvz/cmb81xhry3tsj07mzscwq44nf"
              alt="Fortnite logo"
            />
          </a>

          <ul className="fn-nav-links">
            {links.map((link, i) => (
              <li key={i}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        {/* Barra de búsqueda */}
        <div className="fn-search-container">
          <input type="text" placeholder="Buscar" />
        </div>

        {/* Botones de acciones */}
        <div className="fn-navbar-actions">
          <button className="fn-icon-btn" title="Idioma 🌐">🌐</button>
          <button className="fn-btn-dark">Iniciar sesión</button>
          <button className="fn-btn-yellow">Descargar</button>
        </div>
      </div>
    </header>
  );
}
