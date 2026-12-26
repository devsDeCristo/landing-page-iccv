import { useState } from 'react'
import { flushSync } from 'react-dom'
import { itens, reflexoes } from '../dados/palavra'
import { links } from '../dados/igreja'
import { calmo } from '../lib/ambiente'
import { abre } from '../lib/rota'
import Capa from './Capa'

const filtros = [
  ['Tudo', 'Tudo'],
  ['Mensagem', 'Mensagens'],
  ['Artigo', 'Artigos'],
  ['Reflexão', 'Reflexões'],
]

/* Troca de conteúdo com a transição do navegador, quando ele tem */
function comTransicao(muda) {
  if (document.startViewTransition && !calmo) document.startViewTransition(() => flushSync(muda))
  else muda()
}

function Reflexao({ reflexao, nome, onOutra }) {
  return (
    <div className="refl vidro" style={{ viewTransitionName: nome }}>
      <svg className="est" viewBox="-1 -1 2 2" aria-hidden="true">
        <use href="#e4" />
      </svg>
      <em>{onOutra ? 'Reflexão do dia' : 'Reflexão'}</em>
      <blockquote>{reflexao.texto}</blockquote>
      <small>{reflexao.referencia}</small>
      <div className="mao">{reflexao.pergunta}</div>
      {onOutra && (
        <button className="btn" onClick={onOutra}>
          Outra reflexão
        </button>
      )}
    </div>
  )
}

function Cartao({ item, nome, destaque }) {
  const miolo = (
    <>
      <Capa desenho={item.desenho} cores={item.cores} />
      <div className="c">
        <em>
          {item.tipo}, {item.tempo}
        </em>
        <h3>{item.titulo}</h3>
        {item.resumo && <p>{item.resumo}</p>}
        <small>{item.autor}</small>
      </div>
    </>
  )
  const comum = { className: `it vidro claro${destaque ? ' g' : ''}`, style: { viewTransitionName: nome } }
  if (item.video)
    return (
      <a {...comum} href={`https://www.youtube.com/watch?v=${item.video}`} target="_blank" rel="noopener">
        {miolo}
      </a>
    )
  return (
    <button {...comum} onClick={() => abre(`#${item.id}`)}>
      {miolo}
    </button>
  )
}

export default function Palavra() {
  const [filtro, setFiltro] = useState('Tudo')
  const [doDia, setDoDia] = useState(() => Math.floor(Date.now() / 864e5) % reflexoes.length)
  const outra = () => comTransicao(() => setDoDia((i) => (i + 1) % reflexoes.length))

  return (
    <section id="palavra">
      <div className="w">
        <div className="cab">
          <h2 className="sobe vidro claro rotulo">
            Palavra para <span className="mao">ouvir e ler</span>
          </h2>
          <div className="filtros" id="filtros" role="group" aria-label="Filtrar">
            {filtros.map(([tipo, nome]) => (
              <button key={tipo} aria-pressed={filtro === tipo} onClick={() => comTransicao(() => setFiltro(tipo))}>
                {nome}
              </button>
            ))}
          </div>
        </div>
        <div id="grade">
          {filtro === 'Reflexão'
            ? reflexoes.map((r, i) => <Reflexao key={r.referencia} reflexao={r} nome={`r${i}`} />)
            : itens
                .filter((i) => filtro === 'Tudo' || i.tipo === filtro)
                .map((item, n) =>
                  item.tipo === 'Reflexão' ? (
                    <Reflexao key="reflexao" reflexao={reflexoes[doDia]} nome="r" onOutra={outra} />
                  ) : (
                    <Cartao key={item.titulo} item={item} nome={`i${itens.indexOf(item)}`} destaque={n === 0} />
                  ),
                )}
        </div>
        <div style={{ marginTop: 36 }}>
          <a className="btn" style={{ color: 'var(--esm)' }} href={links.videos} target="_blank" rel="noopener">
            Todas as mensagens no YouTube
          </a>
        </div>
      </div>
    </section>
  )
}
