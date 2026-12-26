import { useEffect, useRef, useState } from 'react'
import desenhaLinhas from '../animacoes/linhas'
import desenhaMundo, { DURACAO } from '../animacoes/mundo'
import { pontos } from '../dados/confissao'
import { useQuadros } from '../hooks/useQuadros'
import { calmo } from '../lib/ambiente'
import { estrela, preparaCanvas } from '../lib/desenho'
import { baixaPontos, preparaPdf, todosOsPontos } from '../lib/pdf'
import { abre } from '../lib/rota'
import Palco from './Palco'

const TOTAL = pontos.length
const PASSO = 360 / TOTAL

function Linhas() {
  const canvas = useRef(null)
  useQuadros(canvas, (t) => {
    const tela = preparaCanvas(canvas.current, 1)
    if (tela) desenhaLinhas(tela.x, tela.W, tela.H, t)
  })
  return <canvas id="linhas" ref={canvas} aria-hidden="true" />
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
    <svg id="sol" viewBox="-215 -215 430 430" role="group" aria-label="Os 14 pontos da confissão de fé">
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
            <path d="M0-72C-34-110-32-158 0-190C32-158 34-110 0-72Z" />
            <text y="-134">{i + 1}</text>
          </g>
        ))}
      </g>
      <circle r="62" fill="#f1f4e0" />
      <g fill="#006b54">
        <rect x="-6" y="-37" width="12" height="74" rx="2" />
        <rect x="-24" y="-18" width="48" height="12" rx="2" />
      </g>
    </svg>
  )
}

/* emLeitura: número do ponto aberto no leitor, ou null. O sol acompanha a leitura */
export default function Firmados({ emLeitura }) {
  const [atual, setAtual] = useState(emLeitura ?? 0)
  const [lidoAntes, setLidoAntes] = useState(emLeitura)
  const [mudou, setMudou] = useState(false)
  const [aviso, setAviso] = useState('')
  const convite = useRef(null)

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

  const baixa = async () => {
    setAviso('Preparando o PDF...')
    setAviso(await baixaPontos(todosOsPontos, 'firmados-na-rocha.pdf'))
  }

  const ponto = pontos[atual]
  return (
    <section id="cremos">
      <Linhas />
      <div className="w">
        <div className="abre">
          <div className="vidro fume painel rotulo sobe">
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
            <svg className="boia" viewBox="-100 -100 200 200" aria-hidden="true">
              <path className="raio" d={estrela(14, 98, 58)} fill="#ffb163" />
            </svg>
            <svg className="boia b" viewBox="0 0 190 100" aria-hidden="true" fill="#7fd3a8">
              <path d="M0 0A50 50 0 0 1 0 100Z" />
              <path d="M45 0A50 50 0 0 1 45 100Z" />
              <path d="M90 0A50 50 0 0 1 90 100Z" />
            </svg>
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
                <button className="btn" id="ler" ref={convite} onClick={() => abre(`#ler-base-${atual + 1}`)}>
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
              </div>
              <div id="msgfe" role="status">
                {aviso}
              </div>
            </div>
          </div>
        </div>
        <details className="lista vidro fume painel">
          <summary>Ler os 14 pontos em lista</summary>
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
        </details>
      </div>
    </section>
  )
}
