import React from "react";
import "./ColeccionesDestacadas.css";
import ColeccionesDestacadasData from "../../data/ColeccionesDestacadasData.js";

const ColeccionesDestacadas = () => {
  return (
    <div className="colecciones-grid">
      {ColeccionesDestacadasData.map((coleccion) => (
        <div
          key={coleccion.id}
          className="coleccion-card"
          style={{ backgroundImage: `url(${coleccion.imagen})` }}
        >
          <div className="coleccion-overlay">
            <h3>{coleccion.titulo}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ColeccionesDestacadas;
