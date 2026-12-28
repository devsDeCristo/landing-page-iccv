import { CREDITO_CONFISSAO, pontos } from '../dados/confissao'
import { links } from '../dados/igreja'
import Moldura, { externo, inicio } from './Moldura'

/* "Justificação pela fé" vira justificacao-pela-fe */
const endereco = (titulo) =>
  titulo
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z]+/g, '-')

function Ponto({ ponto: p, numero }) {
  return (
    <article id={endereco(p.titulo)}>
      <h2>
        <span className="numero">{numero}</span> {p.titulo}
      </h2>
      <p className="resumo">{p.resumo}</p>
      {p.paragrafos.map((t) => (
        <p key={t}>{t}</p>
      ))}
      <blockquote>
        {p.versiculo.texto}
        <cite>{p.versiculo.referencia}</cite>
      </blockquote>
      <p>
        <b>Para a vida:</b> {p.paraVida}
      </p>
      <p className="refs">Textos bíblicos: {p.referencias}</p>
    </article>
  )
}

/* Página /no-que-cremos: os 14 pontos completos, de dados/confissao.js */
export default function NoQueCremos() {
  return (
    <Moldura
      chamada={
        <>
          <h1>
            No que cremos <span className="mao">firmados na rocha</span>
          </h1>
          <p>
            Os {pontos.length} pontos da Confissão de Fé da Igreja de Cristo no Brasil, que a Igreja de Cristo Cidade Verde segue, com os
            textos bíblicos de cada um.
          </p>
        </>
      }
    >
      <div className="w corpo">
        <nav aria-label="Pontos da Confissão de Fé">
          <ol>
            {pontos.map((p) => (
              <li key={p.titulo}>
                <a href={`#${endereco(p.titulo)}`}>{p.titulo}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {pontos.map((p, i) => (
            <Ponto key={p.titulo} ponto={p} numero={i + 1} />
          ))}
          <p className="credito">{CREDITO_CONFISSAO}</p>
        </div>
      </div>
      <section className="convite">
        <div className="w">
          <h2>
            Quer conversar <span className="mao">sobre isso?</span>
          </h2>
          <p>Se ficou alguma pergunta, fale com a gente. E, quando quiser, venha nos visitar em Nova Parnamirim.</p>
          <div className="acoes">
            <a className="btn sol" href={`${inicio}visite`}>
              Ver como é nos visitar
            </a>
            <a className="btn" href={links.whatsapp} {...externo}>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Moldura>
  )
}
