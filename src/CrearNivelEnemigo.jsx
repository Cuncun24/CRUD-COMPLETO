import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CrearNivelEnemigo() {
  const [id_nivel, setIdNivel] = useState(0);
  const [id_enemigo, setIdEnemigo] = useState(0);
  const [cantidad, setCantidad] = useState("");
  const navigate = useNavigate();

  async function crearRelacion(e) {
    e.preventDefault();
    await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/nivel_enemigo", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        apiKey:
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
        Authorization:
          "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998",
      },
      body: JSON.stringify({ id_nivel:id_nivel, id_enemigo:id_enemigo, cantidad: cantidad }),
    });
    navigate("/nivel-enemigo");
  }

  return (
    <div>
      <h2>Crear Nivel-Enemigo</h2>
      <form onSubmit={crearRelacion}>
        <label>Id Nivel</label>
        <input type="number" value={id_nivel} onChange={(e) => setIdNivel(e.target.value)} />
        <label>Id Enemigo</label>
        <input type="number" value={id_enemigo} onChange={(e) => setIdEnemigo(e.target.value)} />
        <label>Cantidad</label>
        <input type="number" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
        <button type="submit">Guardar</button>
      </form>
    </div>
  );
}

export default CrearNivelEnemigo;
