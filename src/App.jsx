import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Enemigo from "./Enemigo";
import CrearEnemigo from "./CrearEnemigo";
import EditarVida from "./EditarVida";
import Nivel from "./Nivel";
import CrearNivel from "./CrearNivel";
import EditarNivel from "./EditarNivel";
import NivelEnemigo from "./NivelEnemigo";
import CrearNivelEnemigo from "./CrearNivelEnemigo";
import EditarNivelEnemigo from "./EditarNivelEnemigo";
import "./styles.css";
function App() {
  return (
    <div className="App"> 
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/enemigo" element={<Enemigo />} />
          <Route path="/enemigo/crear" element={<CrearEnemigo />} />
          <Route path="/editar/:id" element={<EditarVida />} />
          <Route path="/nivel" element={<Nivel />} />
          <Route path="/nivel/crear" element={<CrearNivel />} />
          <Route path="/nivel/editar/:id" element={<EditarNivel />} />
          <Route path="/nivel-enemigo" element={<NivelEnemigo />} />
          <Route path="/nivel-enemigo/crear" element={<CrearNivelEnemigo />} />
          <Route path="/nivel-enemigo/editar/:id" element={<EditarNivelEnemigo />} />
        </Routes>
      </Router>
    </div>
  );
} 

export default App;