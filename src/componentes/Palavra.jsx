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

/* tamanho: '', 'g' (destaque) ou 'g cheio' (linha inteira) */
function Cartao({ item, nome, tamanho }) {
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
  const comum = {
    className: ['it vidro claro', tamanho, !item.resumo && !tamanho && 'sem'].filter(Boolean).join(' '),
    style: { viewTransitionName: nome },
  }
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

/* Convite para o canal: ocupa o espaço que sobra na última linha */
const Canal = ({ sobra }) => (
  <a className={`it yt sem t${sobra}`} style={{ viewTransitionName: 'yt' }} href={links.videos} target="_blank" rel="noopener">
    <Capa desenho="toca" cores={['#00563f', '#7fd3a8']} />
    <div className="c">
      <h3>Todas as mensagens</h3>
      <p>Continue ouvindo no nosso canal do YouTube.</p>
    </div>
  </a>
)

export default function Palavra() {
  const [filtro, setFiltro] = useState('Tudo')
  const [doDia, setDoDia] = useState(() => Math.floor(Date.now() / 864e5) % reflexoes.length)
  const outra = () => comTransicao(() => setDoDia((i) => (i + 1) % reflexoes.length))

  const soReflexoes = filtro === 'Reflexão'
  const soArtigos = filtro === 'Artigo'
  const lista = itens.filter((i) => filtro === 'Tudo' || i.tipo === filtro)
  /* a grade tem três colunas e o destaque ocupa duas: sobra diz quantos cartões há na última linha, contando com ele */
  const sobra = (lista.length + 1) % 3
  const tamanho = (n) => {
    if (n === 0) return 'g'
    if (!soArtigos || !sobra || n !== lista.length - 1) return ''
    return sobra === 1 ? 'g cheio' : 'g'
  }

  return (
    <section id="palavra">
      <div className="w">
        <div className="cab">
          <h2 className="sobe rotulo">Palavra para ouvir e ler</h2>
          <div className="filtros" id="filtros" role="group" aria-label="Filtrar">
            {filtros.map(([tipo, nome]) => (
              <button key={tipo} aria-pressed={filtro === tipo} onClick={() => comTransicao(() => setFiltro(tipo))}>
                {nome}
              </button>
            ))}
          </div>
        </div>
        <div id="grade" className={soReflexoes ? 'so-refl' : undefined}>
          {soReflexoes
            ? reflexoes.map((r, i) => <Reflexao key={r.referencia} reflexao={r} nome={`r${i}`} />)
            : lista.map((item, n) =>
                item.tipo === 'Reflexão' ? (
                  <Reflexao key="reflexao" reflexao={reflexoes[doDia]} nome="r" onOutra={outra} />
                ) : (
                  <Cartao key={item.titulo} item={item} nome={`i${itens.indexOf(item)}`} tamanho={tamanho(n)} />
                ),
              )}
          {!soReflexoes && !soArtigos && <Canal sobra={sobra} />}
        </div>
      </div>
    </section>
  )
}
