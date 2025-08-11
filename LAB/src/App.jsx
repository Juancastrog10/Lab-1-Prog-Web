import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// Importa la Navbar y el HeroBanner
import Navbar from './components/Navbar/Navbar'
import HeroBanner from './components/HeroBanner/HeroBanner'

// Importa el SectionTitle
import SectionTitle from './components/SectionTitle/SectionTitle'

// Importa las mini cards
import MiniCardsRow from './components/MiniCardsRow/MiniCardsRow'

// NUEVO: Importa las cards largas
import GameCardsLong from './components/GameCardsLongData/GameCardsLong.jsx'

// NUEVO: Importa las Noticias
import Noticias from './components/Noticias/Noticias'

// NUEVO: Importa las Colecciones Destacadas
import ColeccionesDestacadas from "./components/ColeccionesDestacadas/ColeccionesDestacadas.jsx";

// NUEVO: Todas las Categorías
import TodasCategorias from "./components/TodasCategorias/TodasCategorias.jsx";

// Importa el SectionSubtitle
import SectionSubtitle from './components/SectionSubtitle/SectionSubtitle.jsx'

// Importa InfoCards
import InfoCards from './components/InfoCards/InfoCards';

// Importa BattlePassBanner
import BattlePassBanner from './components/BattlePassBanner/BattlePassBanner';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* Navbar Fortnite */}
      <Navbar />

      {/* HeroBanner Fortnite x Power Rangers */}
      <HeroBanner />

      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="de Epic" />

      {/* Fila de 6 mini cards */}
      <MiniCardsRow />

      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="Colecciones de juegos" />

      {/* NUEVO: Fila de 4 cards largas */}
      <GameCardsLong />

      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="Noticias" />

      {/* Noticias */}
      <Noticias />

      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="Colecciones destacadas" />

      {/* Colecciones Destacadas */}
      <ColeccionesDestacadas />

      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="Todas las categorías" />

      {/* Todas Las Categorías */}
      <TodasCategorias />
      
      {/* Section Title (texto a la izquierda) */}
      <SectionTitle text="Crea tu propio juego en Fortnite" />
      
      {/* Section Subtitle (texto a la izquierda) */}
      <SectionSubtitle text="Descubre las herramientas disponibles para diseñar tu propio juego y publicarlo en Fortnite." />

      {/* Todas Las Categorías */}
      <InfoCards />

      {/* Battle Pass Banner */}
      <BattlePassBanner />
    </>
  )
}

export default App
