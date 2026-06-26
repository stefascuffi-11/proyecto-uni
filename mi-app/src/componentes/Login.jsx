import { useState } from "react";
import "./Login.css";
import Logo from "../assets/Logoo/Logo-municipalidad.jpg";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ DNI: usuario, password });
  };   

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo-box">
            <img src={Logo} alt="Logo Municipalidad" className="logo" />
          </div>

          <section>
            <h1>Municipalidad de Benito Juárez</h1>
            <span>Sistema de Gestión de Turnos</span>
          </section>
        </div>
      </header>

      <main className="main">
        <div className="login-card">
          <div className="card-header">
            <h2>Ingresar al Sistema</h2>
            <p>Acceda con su DNI y contraseña</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>DNI</label>
              <input
                type="text"
                placeholder="Ingrese su DNI"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>Contraseña</label>
              <input
                type="password"
                placeholder="Ingrese su contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="login-btn">
              Iniciar Sesión
            </button>

            <div className="register-section">
              <span>¿No tenés cuenta?</span>
              <a href="/registro">Registrate ahora</a>
            </div>
          </form>
        </div>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Municipalidad de Benito Juárez</p>
      </footer>
    </div>
  );
}