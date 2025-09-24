import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="app-container">
      <div className="topbar">
        <div>
          <h1>Panel de Gestión</h1>
          <div className="subtitle">Enemigos, Niveles y relaciones</div>
        </div>
        <div className="row">
          <button className="theme-toggle" id="themeToggle"></button>
        </div>
      </div>
      <div className="home-grid">
        <div className="card">
          <div className="title">
            <div className="icon">E</div>
            <div>
              <div className="label">Enemigos</div>
              <div className="desc">Ver, crear, editar y eliminar enemigos.</div>
            </div>
          </div>
          <div className="actions">
            <Link to="/enemigo"><button className="btn">Ir A Enemigos</button></Link>
            <Link to="/enemigo/crear"><button className="btn ghost">Crear</button></Link>
          </div>
        </div>

        <div className="card">
          <div className="title">
            <div className="icon">N</div>
            <div>
              <div className="label">Niveles</div>
              <div className="desc">Gestiona niveles del juego.</div>
            </div>
          </div>
          <div className="actions">
            <Link to="/nivel"><button className="btn">Ir A Niveles</button></Link>
            <Link to="/nivel/crear"><button className="btn ghost">Crear</button></Link>
          </div>
        </div>

        <div className="card">
          <div className="title">
            <div className="icon">N-E</div>
            <div>
              <div className="label">Nivel De Enemigo</div>
              <div className="desc">Asigna niveles a enemigos.</div>
            </div>
          </div>
          <div className="actions">
            <Link to="/nivel-enemigo"><button className="btn">Ir A Nivel - Enemigo</button></Link>
            <Link to="/nivel-enemigo/crear"><button className="btn ghost">Crear</button></Link>
          </div>
        </div>
      </div>

      <div className="animated-accent mt-12" />
    </div>
  );
}

export default Home;

