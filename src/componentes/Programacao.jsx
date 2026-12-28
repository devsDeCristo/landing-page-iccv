import { useEffect, useMemo, useRef, useState } from 'react'
import { encontros } from '../dados/agenda'
import { estrela } from '../lib/desenho'
import { imagem } from '../lib/caminhos'
import { proximoDaSemana, revezamento, semanaDaTela } from '../lib/semana'
import { agoraEmFortaleza, DIAS } from '../lib/tempo'
import SalaDeOracao from './SalaDeOracao'

/* Artes da semana abertas em leque: toque para escolher, arraste para passar */
function Leque({ semana, atual, onEscolhe }) {
  const inicio = useRef(null)
  const arrastou = useRef(false)
  const N = semana.length

  useEffect(() => {
    const solta = (e) => {
      if (inicio.current === null) return
      const d = e.clientX - inicio.current
      inicio.current = null
      if (Math.abs(d) <= 40) return
      arrastou.current = true
      onEscolhe(atual + (d < 0 ? 1 : -1))
    }
    window.addEventListener('pointerup', solta)
    return () => window.removeEventListener('pointerup', solta)
  }, [atual, onEscolhe])

  return (
    <div
      id="leque"
      role="group"
      aria-label="Artes da programação"
      onPointerDown={(e) => {
        inicio.current = e.clientX
        arrastou.current = false
      }}
    >
      {semana.map((e, i) => {
        let k = i - atual
        if (k > N / 2) k -= N
        if (k < -N / 2) k += N
        return (
          <button
            key={e.arte}
            style={{ '--k': k, '--ab': Math.abs(k) }}
            aria-label={`${e.titulo}, ${DIAS[e.dia]} às ${e.hora}`}
            onClick={() => {
              if (!arrastou.current) onEscolhe(i === atual ? atual + 1 : i)
              arrastou.current = false
            }}
          >
            <img src={imagem(`${e.arte}.webp`)} alt="" draggable="false" />
          </button>
        )
      })}
    </div>
  )
}

function AvisoRevezamento({ agora }) {
  const { lista, antes } = revezamento(agora)
  if (lista.length < 2) return null
  return (
    <p id="reveza">
      <b>Discipulado às quintas, 19h30</b>
      {antes ? 'Volta depois do Carnaval, uma quinta de cada' : 'Uma quinta de cada'}:{' '}
      {lista.map((r) => `${r.titulo} em ${r.data}`).join(' e ')}.
    </p>
  )
}

export default function Programacao() {
  const agora = useMemo(agoraEmFortaleza, [])
  const semana = useMemo(() => (import.meta.env.SSR ? encontros : semanaDaTela(agora)), [agora])
  const [atual, setAtual] = useState(() => proximoDaSemana(semana, agora))
  const [mudou, setMudou] = useState(false)
  const escolhe = (i) => {
    setAtual((i + semana.length) % semana.length)
    setMudou(true)
  }
  const e = semana[atual]

  return (
    <section id="programacao">
      <svg className="orna" data-gira=".12" style={{ right: -84, top: 150, width: 430 }} viewBox="-110 -110 220 220" aria-hidden="true">
        <circle r="72" fill="#006b54" />
        <path className="raio" d={estrela(14, 62, 36)} fill="#ffb163" />
        <path id="aro" d="M-88 0A88 88 0 1 1 88 0A88 88 0 1 1-88 0" fill="none" />
        <text fontFamily="Elsie" fontSize="15.6" fill="#006b54">
          <textPath href="#aro" textLength="548">
            {'aprender servindo ✦ ir amando ✦ aprender servindo ✦ ir amando ✦ '}
          </textPath>
        </text>
      </svg>
      <svg className="orna luas" style={{ left: -10, bottom: 34, width: 190 }} viewBox="0 0 190 100" aria-hidden="true" fill="#ffb163">
        <path d="M0 0A50 50 0 0 1 0 100Z" />
        <path d="M45 0A50 50 0 0 1 45 100Z" />
        <path d="M90 0A50 50 0 0 1 90 100Z" />
      </svg>
      <svg className="orna luas" style={{ right: '33%', bottom: 52, width: 250 }} viewBox="0 0 190 100" aria-hidden="true" fill="#006b54">
        <path d="M50 0A50 50 0 0 0 50 100Z" />
        <path d="M95 0A50 50 0 0 0 95 100Z" />
        <path d="M140 0A50 50 0 0 0 140 100Z" />
      </svg>
      <div className="w">
        <h2 className="sobe vidro claro rotulo">
          Tem encontro
          <br />
          quase todo dia
        </h2>
        <div className="semana">
          <Leque semana={semana} atual={atual} onEscolhe={escolhe} />
          <div className="vidro claro painel">
            <div id="dia" aria-live="polite">
              <div key={atual} className={mudou ? 'troca' : ''}>
                <div className="mao">
                  {DIAS[e.dia]}, {e.fim ? '5h às 00h' : e.hora}
                </div>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
            </div>
            <div className="dias" id="dias">
              {semana.map((d, i) => (
                <button key={d.arte} aria-pressed={i === atual} onClick={() => escolhe(i)}>
                  <span>{DIAS[d.dia]}</span>
                  <span>{d.titulo}</span>
                  <b>
                    {d.hora}
                    {d.fim ? ` às ${d.fim}` : ''}
                  </b>
                </button>
              ))}
            </div>
            {!import.meta.env.SSR && <AvisoRevezamento agora={agora} />}
            <a className="btn" style={{ marginTop: 22, color: 'var(--esm)' }} href="#agenda">
              Ver o mês inteiro
            </a>
          </div>
        </div>
        <SalaDeOracao agora={agora} />
      </div>
    </section>
  )
}
