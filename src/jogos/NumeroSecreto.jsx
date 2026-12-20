import { useState } from "react";

const NIVEIS = {
  facil: { nome: "Fácil", icone: "🌱", min: 1, max: 20, penalidade: 100 },
  medio: { nome: "Médio", icone: "⚡", min: 1, max: 100, penalidade: 60 },
  dificil: { nome: "Difícil", icone: "🔥", min: 1, max: 500, penalidade: 40 },
};

const sortear = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export default function NumeroSecreto({ onVoltar }) {
  const [chave, setChave] = useState(null);
  const [secreto, setSecreto] = useState(0);
  const [palpite, setPalpite] = useState("");
  const [historico, setHistorico] = useState([]);
  const [aviso, setAviso] = useState("");
  const [pontos, setPontos] = useState(null);

  const nivel = chave ? NIVEIS[chave] : null;

  function iniciar(k) {
    setChave(k);
    setSecreto(sortear(NIVEIS[k].min, NIVEIS[k].max));
    setPalpite("");
    setHistorico([]);
    setAviso("");
    setPontos(null);
  }

  function chutar(e) {
    e.preventDefault();
    const texto = palpite.trim();
    const valor = Number(texto);

    if (texto === "" || !Number.isInteger(valor)) {
      setAviso("Digite um número inteiro para jogar.");
      return;
    }
    if (valor < nivel.min || valor > nivel.max) {
      setAviso(`Escolha um número entre ${nivel.min} e ${nivel.max}.`);
      return;
    }

    setAviso("");
    setPalpite("");

    if (valor === secreto) {
      const erros = historico.length;
      setPontos(Math.max(100, 1000 - erros * nivel.penalidade));
      setHistorico([...historico, { valor, dica: "acertou" }]);
    } else {
      setHistorico([...historico, { valor, dica: secreto > valor ? "maior" : "menor" }]);
    }
  }

  // ---------- tela de escolha do nível ----------
  if (!chave) {
    return (
      <section className="jogo-tela">
        <h2>🔢 Caça ao Número Secreto</h2>
        <p>Escolha o nível:</p>
        <div className="niveis">
          {Object.entries(NIVEIS).map(([k, n]) => (
            <button key={k} className={`nivel ${k}`} onClick={() => iniciar(k)}>
              <span>{n.icone} {n.nome}</span>
              <small>{n.min} a {n.max}</small>
            </button>
          ))}
        </div>
        <button className="link" onClick={onVoltar}>← Voltar aos jogos</button>
      </section>
    );
  }

  // ---------- tela do jogo ----------
  const ultimo = historico[historico.length - 1];

  return (
    <section className="jogo-tela">
      <h2>🔢 Caça ao Número Secreto</h2>

      <div className="chips">
        <span className="chip faixa">{nivel.icone} Nível {nivel.nome}</span>
        <span className="chip turma">Tentativas: {historico.length}</span>
      </div>

      <p>Estou pensando em um número de {nivel.min} a {nivel.max}.</p>

      {pontos === null ? (
        <>
          <div
            className={`dica ${ultimo ? ultimo.dica : "inicio"}`}
            role="status"
            aria-live="polite"
          >
            {!ultimo && "Faça o seu primeiro palpite!"}
            {ultimo?.dica === "maior" && `⬆️ Tente um número maior que ${ultimo.valor}`}
            {ultimo?.dica === "menor" && `⬇️ Tente um número menor que ${ultimo.valor}`}
          </div>

          <form onSubmit={chutar} className="chute">
            <input
              value={palpite}
              onChange={(e) => setPalpite(e.target.value)}
              inputMode="numeric"
              placeholder="Seu palpite"
              aria-label="Seu palpite"
              autoFocus
            />
            <button type="submit">Chutar</button>
          </form>
        </>
      ) : (
        <div className="vitoria">
          <span className="festa" aria-hidden="true">🎉</span>
          <span>Você acertou em {historico.length} tentativa(s)!</span>
          <strong>Pontuação: {pontos}</strong>
          <button onClick={() => iniciar(chave)}>Jogar de novo</button>
        </div>
      )}

      {aviso && <p className="erro" role="alert">{aviso}</p>}

      {historico.length > 0 && (
        <ul className="historico" aria-label="Seus palpites">
          {[...historico].reverse().map((h, i) => (
            <li key={i} className={h.dica}>
              <strong>{h.valor}</strong>
              <span>
                {h.dica === "acertou" && "✅ Acertou!"}
                {h.dica === "maior" && "⬆️ o número é maior"}
                {h.dica === "menor" && "⬇️ o número é menor"}
              </span>
            </li>
          ))}
        </ul>
      )}

      <button className="link" onClick={() => setChave(null)}>← Trocar nível</button>
    </section>
  );
}