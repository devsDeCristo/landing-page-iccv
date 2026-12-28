import { useEffect, useRef, useState } from 'react'
import { CREDITO_CONFISSAO, pontos } from '../dados/confissao'
import { itens } from '../dados/palavra'
import { baixaPontos, preparaPdf, todosOsPontos } from '../lib/pdf'
import { fecha, troca } from '../lib/rota'
import Capa from './Capa'

const TOTAL = pontos.length
const PETALA = 'M0-84C-34-118-32-168 0-204C32-168 34-118 0-84Z'

function CapaDoPonto({ numero }) {
  return (
    <div className="capa cb">
      <svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g transform="translate(200 236)">
          {pontos.map((p, j) => {
            let cor = j % 2 ? '#0b8468' : '#006b54'
            if (j === numero) cor = '#ffb163'
            return (
              <g key={p.titulo} transform={`rotate(${((j - numero) * 360) / TOTAL})`}>
                <path d={PETALA} fill={cor} fillOpacity={j === numero ? 1 : 0.8} stroke="#ffffff55" />
                <path d="M0-84V-204C32-168 34-118 0-84Z" fill="#02180f" fillOpacity=".2" />
                <path d={PETALA} fill="url(#fundo-flor)" />
                <path d={PETALA} fill="url(#grao-svg)" />
              </g>
            )
          })}
          <circle r="80" fill="#f1f4e0" />
          <circle r="80" fill="url(#luz-svg)" />
          <circle r="80" fill="url(#grao-svg)" />
          <text className="num" y="-18">
            {numero + 1}
          </text>
        </g>
      </svg>
    </div>
  )
}

function Ponto({ numero }) {
  const p = pontos[numero]
  return (
    <>
      <CapaDoPonto numero={numero} />
      <article>
        <h3>{p.titulo}</h3>
        <p className="resumo">{p.resumo}</p>
        {p.paragrafos.slice(0, 2).map((t) => (
          <p key={t}>{t}</p>
        ))}
        <blockquote>
          {p.versiculo.texto} ({p.versiculo.referencia})
        </blockquote>
        {p.paragrafos.slice(2).map((t) => (
          <p key={t}>{t}</p>
        ))}
        <div className="vida">
          <b>para a vida</b>
          {p.paraVida}
        </div>
        <p className="refs">Textos bíblicos: {p.referencias}</p>
        <small>{CREDITO_CONFISSAO}</small>
      </article>
    </>
  )
}

function Artigo({ item }) {
  return (
    <>
      <Capa desenho={item.desenho} cores={item.cores} />
      <article>
        <h3>{item.titulo}</h3>
        <small>
          {item.autor}. {item.tempo}.
        </small>
        {item.corpo.map((b) => (b.citacao ? <blockquote key={b.citacao}>{b.citacao}</blockquote> : <p key={b.texto}>{b.texto}</p>))}
      </article>
    </>
  )
}

/* Número do ponto no endereço #ler-base-N, começando em 0, ou null */
export function pontoDaRota(rota) {
  const achado = rota.match(/^#ler-base-(\d+)$/)
  return achado && pontos[achado[1] - 1] ? achado[1] - 1 : null
}

/* Janela de leitura das bases de fé e dos artigos */
export default function Leitor({ rota }) {
  const janela = useRef(null)
  const rolo = useRef(null)
  const faixa = useRef(null)
  const [aviso, setAviso] = useState({ rota: '', texto: '' })

  const numero = pontoDaRota(rota)
  const artigo = itens.find((i) => i.id && `#${i.id}` === rota)
  const aberto = numero !== null || Boolean(artigo)
  const fechar = () => fecha(numero === null ? '#palavra' : '#cremos')

  const progresso = () => {
    const { scrollHeight, clientHeight, scrollTop } = rolo.current
    const resto = scrollHeight - clientHeight
    faixa.current.style.transform = `scaleX(${resto > 4 ? scrollTop / resto : 1})`
  }

  useEffect(() => {
    const d = janela.current
    if (!aberto) {
      if (d.open) d.close()
      return
    }
    if (!d.open) d.showModal()
    rolo.current.scrollTop = 0
    progresso()
    if (rota.startsWith('#ler-base-')) preparaPdf().catch(() => {})
  }, [aberto, rota])

  const baixa = async (ids, nome) => {
    setAviso({ rota, texto: 'Preparando o PDF...' })
    setAviso({ rota, texto: await baixaPontos(ids, nome) })
  }
  const vaiPara = (n) => troca(`#ler-base-${((n + TOTAL) % TOTAL) + 1}`)

  return (
    <dialog
      id="leitor"
      aria-label="Leitura"
      ref={janela}
      onCancel={(e) => {
        e.preventDefault()
        fechar()
      }}
      onClick={(e) => {
        if (e.target === janela.current) fechar()
      }}
    >
      <div className="prog" ref={faixa} />
      <button className="fecha" onClick={fechar}>
        Fechar
      </button>
      <div className="rol" ref={rolo} onScroll={progresso}>
        {numero !== null && <Ponto numero={numero} />}
        {artigo && <Artigo key={artigo.id} item={artigo} />}
      </div>
      <div className="pel" hidden={numero === null}>
        <div className="acoes">
          <button className="btn" id="lant" aria-label="Ponto anterior" onClick={() => vaiPara(numero - 1)}>
            ←
          </button>
          <button className="btn" id="lseg" aria-label="Próximo ponto" onClick={() => vaiPara(numero + 1)}>
            →
          </button>
          <button className="btn sol" id="baixa1" onClick={() => baixa([numero], `ponto-de-fe-${numero + 1}.pdf`)}>
            Baixar este texto
          </button>
          <button className="btn" id="baixa14" onClick={() => baixa(todosOsPontos, 'firmados-na-rocha.pdf')}>
            Baixar os 14
          </button>
        </div>
        <div id="msgler" role="status">
          {aviso.rota === rota ? aviso.texto : ''}
        </div>
      </div>
    </dialog>
  )
}
