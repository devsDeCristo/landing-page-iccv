import { useEffect, useRef, useState } from 'react'
import desenhaMundo, { DURACAO } from '../animacoes/mundo'
import { pontos } from '../dados/confissao'
import { useTinta } from '../hooks/useTinta'
import { calmo } from '../lib/ambiente'
import { baixaPontos, preparaPdf, todosOsPontos } from '../lib/pdf'
import { abre } from '../lib/rota'
import Palco from './Palco'

const TOTAL = pontos.length
const PASSO = 360 / TOTAL

const PETALA = 'M0-72C-34-110-32-158 0-190C32-158 34-110 0-72Z'

function Cruz() {
  const cruz = useRef(null)
  useTinta(cruz)
  return (
    <g className="cruz-flor" ref={cruz} fill="#006b54">
      <rect x="-6" y="-37" width="12" height="74" rx="2" />
      <rect x="-24" y="-18" width="48" height="12" rx="2" />
    </g>
  )
}

/* Sol de 14 pétalas: gira até a escolhida pelo caminho mais curto */
function Sol({ atual, onEscolhe }) {
  const roda = useRef(null)
  const giro = useRef({ ponto: 0, angulo: 0, mostrado: 0 })

  useEffect(() => {
    const g = giro.current
    let volta = atual - g.ponto
    if (volta > TOTAL / 2) volta -= TOTAL
    if (volta < -TOTAL / 2) volta += TOTAL
    g.angulo -= volta * PASSO
    g.ponto = atual
    const de = g.mostrado
    const ate = g.angulo
    const poe = (a) => {
      g.mostrado = a
      roda.current.setAttribute('transform', `rotate(${a.toFixed(2)})`)
    }
    if (calmo || de === ate) {
      poe(ate)
      return undefined
    }
    const inicio = performance.now()
    let quadro
    const passo = (t) => {
      const k = Math.max(0, Math.min(1, (t - inicio) / 1100))
      const z = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2
      poe(de + (ate - de) * z)
      if (k < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [atual])

  return (
    <svg id="sol" viewBox="-206 -206 412 412" role="group" aria-label="Os 14 pontos da confissão de fé">
      <g className="roda" ref={roda}>
        {pontos.map((p, i) => (
          <g
            key={p.titulo}
            className={`p${i === atual ? ' on' : ''}`}
            tabIndex="0"
            role="button"
            aria-label={`${i + 1}. ${p.titulo}`}
            aria-pressed={i === atual}
            transform={`rotate(${i * PASSO})`}
            onClick={() => onEscolhe(i)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return
              e.preventDefault()
              onEscolhe(i)
            }}
          >
            <path d={PETALA} />
            <path className="dobra" d="M0-72V-190C32-158 34-110 0-72Z" />
            <path className="fundo" d={PETALA} />
            <path className="gr" d={PETALA} />
            <text y="-134">{i + 1}</text>
          </g>
        ))}
      </g>
      <circle r="89" fill="url(#sombra-flor)" pointerEvents="none" />
      <circle r="62" fill="#f1f4e0" />
      <circle r="62" fill="url(#luz-svg)" />
      <circle r="62" fill="url(#grao-svg)" />
      <Cruz />
    </svg>
  )
}

/* emLeitura: número do ponto aberto no leitor, ou null. O sol acompanha a leitura */
export default function Firmados({ emLeitura }) {
  const [atual, setAtual] = useState(emLeitura ?? 0)
  const [lidoAntes, setLidoAntes] = useState(emLeitura)
  const [mudou, setMudou] = useState(false)
  const [aviso, setAviso] = useState('')
  const [emLista, setEmLista] = useState(false)
  const convite = useRef(null)
  const lista = useRef(null)

  const escolhe = (i) => {
    setAtual((i + TOTAL) % TOTAL)
    setMudou(true)
  }
  if (emLeitura !== lidoAntes) {
    setLidoAntes(emLeitura)
    if (emLeitura !== null && emLeitura !== atual) escolhe(emLeitura)
  }

  useEffect(() => {
    if (mudou && !calmo)
      convite.current.animate([{ opacity: 1 }, { opacity: 0.7, offset: 0.3 }, { opacity: 1 }], { duration: 900, delay: 350 })
  }, [atual, mudou])

  useEffect(() => {
    if (!emLista) return
    lista.current.focus({ preventScroll: true })
    lista.current.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' })
  }, [emLista])

  const baixa = async () => {
    setAviso('Preparando o PDF...')
    setAviso(await baixaPontos(todosOsPontos, 'firmados-na-rocha.pdf'))
  }

  const ponto = pontos[atual]
  return (
    <section id="cremos">
      <div className="w">
        <div className="abre">
          <div className="rotulo sobe">
            <h2>
              Firmados <span className="mao">na rocha</span>
            </h2>
            <p style={{ marginTop: 16, maxWidth: '36rem' }}>
              Os 14 pontos da Confissão de Fé da Igreja de Cristo no Brasil. Toque em uma pétala para conhecer cada ponto.
            </p>
          </div>
          <Palco
            id="mundo"
            duracao={DURACAO}
            desenha={desenhaMundo}
            rotulo="o globo gira até o Brasil, pessoas dão as mãos, dele sai a logo e o nome Igreja de Cristo no Brasil se torna Igreja de Cristo Cidade Verde."
          />
        </div>
        <div className="credo">
          <Sol atual={atual} onEscolhe={escolhe} />
          <div className="atras">
            <div className="vidro fume painel">
              <div id="ponto" aria-live="polite">
                <div key={atual} className={mudou ? 'troca' : ''}>
                  <h3>{ponto.titulo}</h3>
                  <p>
                    {ponto.resumo}
                    <small>{ponto.referencias}</small>
                  </p>
                </div>
              </div>
              <div className="acoes" style={{ marginTop: 24 }}>
                <button className="btn sol" id="ler" ref={convite} onClick={() => abre(`#ler-base-${atual + 1}`)}>
                  <span>Ver texto completo</span>
                </button>
                <button
                  className="btn"
                  id="todos"
                  onClick={baixa}
                  onPointerEnter={() => preparaPdf().catch(() => {})}
                  onFocus={() => preparaPdf().catch(() => {})}
                >
                  Baixar os 14 pontos
                </button>
              </div>
              <div className="acoes vira">
                <button className="btn" id="ant" onClick={() => escolhe(atual - 1)}>
                  Anterior
                </button>
                <button className="btn" id="seg" onClick={() => escolhe(atual + 1)}>
                  Próximo
                </button>
                <button className="btn" id="em-lista" aria-expanded={emLista} aria-controls="lista" onClick={() => setEmLista(!emLista)}>
                  {emLista ? 'Fechar lista' : 'Ler em lista'}
                </button>
              </div>
              <a className="mais" href={`${import.meta.env.BASE_URL}no-que-cremos`} style={{ marginTop: 18 }}>
                Ler os 14 pontos em uma página
              </a>
              <div id="msgfe" role="status">
                {aviso}
              </div>
            </div>
          </div>
        </div>
        <div
          className="lista vidro fume painel"
          id="lista"
          ref={lista}
          tabIndex="-1"
          role="region"
          aria-label="Os 14 pontos em lista"
          hidden={!emLista}
        >
          <ol id="ol">
            {pontos.map((p, i) => (
              <li key={p.titulo}>
                <b>{p.titulo}</b>
                {p.resumo} <i>{p.referencias}</i>{' '}
                <a className="mais" href={`#ler-base-${i + 1}`} aria-label={`Ver texto completo: ${p.titulo}`}>
                  Ver texto completo
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
