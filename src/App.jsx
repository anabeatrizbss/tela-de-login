import React, { useState } from "react";
import "./App.css";
import icone from "./assets/icone.png";
import { Mail, Lock, Eye } from "lucide-react";

function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  function entrar(e) {
    e.preventDefault();
    alert("Email: " + email + "\nSenha: " + senha);
  }

  return (
    <div className="login-container">
      <div className="foto-perfil">
        <img src={icone} alt="icone de perfil" />
      </div>

      <form onSubmit={entrar} className="login-form">
        <div className="input-group">
          <Mail className="icon" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <Lock className="icon" />
          <input
            type={mostrarSenha ? "text" : "password"}
            placeholder="Password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
          <Eye
            className="icon-right"
            onClick={() => setMostrarSenha(!mostrarSenha)}
          />
        </div>

        <button type="submit">Entrar</button>

        <div className="links">
          <a href="#">Signup</a>
          <a href="#">Forgot Password</a>
        </div>
      </form>
    </div>
  );
}

export default App;
