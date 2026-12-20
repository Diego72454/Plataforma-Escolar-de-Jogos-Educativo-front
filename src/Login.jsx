import { useState } from "react";
import { login } from "./api.js";

export default function Login({ onEntrar }) {
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro("");

    if (!matricula.trim() || !senha) {
      setErro("Preencha a matrícula e a senha.");
      return;
    }

    setCarregando(true);
    try {
      onEntrar(await login(matricula.trim(), senha));
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="card">
      <div className="mascote" aria-hidden="true">🎮</div>
      <h1>Jogos Educativos</h1>
      <p className="sub">Digite sua matrícula e sua senha para jogar.</p>

      <form onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="matricula">Matrícula</label>
          <input
            id="matricula"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            autoComplete="username"
            inputMode="numeric"
          />
        </div>

        <div className="campo">
          <label htmlFor="senha">Senha ou PIN</label>
          <div className="campo-senha">
            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="olho"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              aria-pressed={mostrarSenha}
              aria-label={mostrarSenha ? "Esconder a senha" : "Mostrar a senha"}
            >
              {mostrarSenha ? "🙈" : "👁️"}
            </button>
          </div>
        </div>

        {erro && <p className="erro" role="alert">{erro}</p>}

        <button type="submit" disabled={carregando}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>
    </main>
  );
}