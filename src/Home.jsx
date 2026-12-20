import { useState } from "react";
import { CATALOGO } from "./jogos/catalogo.js";

// Cada jogo ganha uma cor de capa diferente (ciclo de matizes)
const MATIZES = [48, 165, 335, 215, 270];

export default function Home({ aluno, onSair }) {
  const [jogoAberto, setJogoAberto] = useState(null);

  // Mostra só os jogos compatíveis com a turma do aluno ("4º Ano" -> 4)
  const ano = parseInt(aluno.turma, 10);
  const jogos = CATALOGO.filter((j) => ano >= j.anoMin && ano <= j.anoMax);

  if (jogoAberto) {
    const { Componente } = jogoAberto;
    return (
      <main className="card larga">
        <Componente onVoltar={() => setJogoAberto(null)} />
      </main>
    );
  }

  return (
    <main className="card larga">
      <header className="topo">
        <div className="avatar" aria-hidden="true">
          {aluno.nome.trim().charAt(0).toUpperCase()}
        </div>
        <div className="saudacao">
          <h1>Olá, {aluno.nome}! 👋</h1>
          <div className="chips">
            <span className="chip turma">Turma: {aluno.turma}</span>
            <span className="chip faixa">Faixa etária: {aluno.faixaEtaria}</span>
          </div>
        </div>
        <button className="link sair" onClick={onSair}>Sair</button>
      </header>

      <h2>Jogos da sua turma</h2>
      {jogos.length === 0 && (
        <p className="vazio">Ainda não há jogos para a sua turma. Volte em breve!</p>
      )}

      <div className="jogos">
        {jogos.map((j) => (
          <article
            key={j.id}
            className="jogo"
            style={{ "--matiz": MATIZES[(j.id - 1) % MATIZES.length] }}
          >
            <div className="capa"><span>{j.capa}</span></div>
            <div className="corpo">
              <h3>{j.titulo}</h3>
              <p>{j.descricao}</p>
              <p className="meta">{j.faixa}</p>
              <ul className="pills" aria-label="Níveis">
                {j.niveis.map((n) => <li key={n} className="pill">{n}</li>)}
              </ul>
              <button onClick={() => setJogoAberto(j)}>▶ Jogar</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}