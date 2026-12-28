import { useEffect, useMemo, useRef, useState } from 'react'
import { encontros, recesso } from '../dados/agenda'
import { useTinta } from '../hooks/useTinta'
import { quieto } from '../lib/movimento'
import { estrela } from '../lib/desenho'
import { imagem } from '../lib/caminhos'
import { emRecesso, proximoDaSemana, revezamento, semanaDaTela } from '../lib/semana'
import { agoraEmFortaleza, DIAS, horaCurta, MEIA_NOITE } from '../lib/tempo'
import SalaDeOracao from './SalaDeOracao'

const ESPERA = 10000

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
    const desiste = () => {
      inicio.current = null
    }
    window.addEventListener('pointerup', solta)
    window.addEventListener('pointercancel', desiste)
    return () => {
      window.removeEventListener('pointerup', solta)
      window.removeEventListener('pointercancel', desiste)
    }
  }, [atual, onEscolhe])

  return (
    <div
      id="leque"
      className={N < 4 ? 'poucas' : undefined}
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
            aria-label={`${e.titulo}, ${DIAS[e.dia]} às ${horaCurta(e.hora)}`}
            onClick={() => {
              if (!arrastou.current) onEscolhe(i === atual ? atual + 1 : i)
              arrastou.current = false
            }}
          >
            <img loading="lazy" decoding="async" src={imagem(`${e.arte}.webp`)} alt="" draggable="false" />
          </button>
        )
      })}
    </div>
  )
}

function AvisoRevezamento({ agora }) {
  const { lista, antes, pausa } = revezamento(agora)
  if (lista.length < 2) return null
  if (pausa)
    return (
      <p id="reveza">
        <b>Teleios e Ezer às quintas, 19h30</b>Uma quinta de cada. Em recesso por enquanto.
      </p>
    )
  return (
    <p id="reveza">
      <b>Teleios e Ezer às quintas, 19h30</b>
      {antes ? 'Voltam depois do Carnaval, uma quinta de cada' : 'Uma quinta de cada'}:{' '}
      {lista.map((r) => `${r.titulo} em ${r.data}`).join(' e ')}.
    </p>
  )
}

/* Sol com o lema em volta, atrás da lista */
function SolGirando() {
  const svg = useRef(null)
  useTinta(svg)
  return (
    <svg
      className="orna"
      ref={svg}
      data-gira=".12"
      style={{ right: 'max(76px,calc(50vw - 540px))', top: 42, width: 290 }}
      viewBox="-110 -110 220 220"
      aria-hidden="true"
    >
      <circle r="72" fill="#006b54" />
      <path className="raio" d={estrela(14, 62, 36)} fill="#ffb163" />
      <path id="aro" d="M-88 0A88 88 0 1 1 88 0A88 88 0 1 1-88 0" fill="none" />
      <text fontFamily="Elsie" fontSize="15.6" fill="#006b54">
        <textPath href="#aro" textLength="548">
          {'aprender servindo ✦ ir amando ✦ aprender servindo ✦ ir amando ✦ '}
        </textPath>
      </text>
    </svg>
  )
}

export default function Programacao() {
  const agora = useMemo(agoraEmFortaleza, [])
  const semana = useMemo(() => (import.meta.env.SSR ? encontros : semanaDaTela(agora)), [agora])
  const [atual, setAtual] = useState(() => proximoDaSemana(semana, agora))
  const [mudou, setMudou] = useState(false)
  const [sozinho, setSozinho] = useState(false)
  const bloco = useRef(null)
  const temPausa = recesso.artes.some((a) => emRecesso(a, agora))
  const escolhe = (i) => {
    setAtual((i + semana.length) % semana.length)
    setMudou(true)
    setSozinho(false)
  }
  const e = semana[atual]

  /* troca sozinha a cada 10 segundos. Espera quando a pessoa mexe, lê pelo teclado, pausa as animações ou está em outra parte */
  useEffect(() => {
    const area = bloco.current
    let naTela = false
    let ultima = performance.now()
    const mexeu = () => {
      ultima = performance.now()
    }
    const olho = new IntersectionObserver(
      ([v]) => {
        if (v.isIntersecting !== naTela) mexeu()
        naTela = v.isIntersecting
      },
      { threshold: 0.25 },
    )
    olho.observe(area.querySelector('#leque'))
    const gestos = ['pointerdown', 'pointermove', 'keydown']
    gestos.forEach((g) => area.addEventListener(g, mexeu, { passive: true }))
    const ocupada = () =>
      quieto() || document.hidden || area.querySelector(':focus-visible') || document.querySelector('dialog[open], #nav.aberto')
    const relogio = setInterval(() => {
      if (semana.length < 2 || !naTela || performance.now() - ultima < ESPERA || ocupada()) return
      mexeu()
      setSozinho(true)
      setMudou(true)
      setAtual((i) => (i + 1) % semana.length)
    }, 400)
    return () => {
      clearInterval(relogio)
      olho.disconnect()
      gestos.forEach((g) => area.removeEventListener(g, mexeu))
    }
  }, [semana])

  return (
    <section id="programacao">
      <SolGirando />
      <div className="w">
        <h2 className="sobe rotulo" id="tit-prog">
          Tem encontro
          <br />
          {temPausa ? 'toda semana' : 'quase todo dia'}
        </h2>
        <div className="semana" ref={bloco}>
          <Leque semana={semana} atual={atual} onEscolhe={escolhe} />
          <div className="vidro claro painel">
            <div id="dia" aria-live={sozinho ? 'off' : 'polite'}>
              <div key={atual} className={mudou ? 'troca' : ''}>
                <div className="mao">
                  {DIAS[e.dia]}, {horaCurta(e.hora)}
                  {e.fim ? ' à meia-noite' : ''}
                </div>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </div>
            </div>
            <div className="dias" id="dias">
              {semana.map((d, i) => (
                <button key={d.arte} aria-pressed={i === atual} onClick={() => escolhe(i)}>
                  <span>{DIAS[d.dia]}</span>
                  <span>
                    {d.titulo}
                    {d.nota && <small>{d.nota}</small>}
                  </span>
                  <b>
                    {horaCurta(d.hora)}
                    {d.fim ? ` à ${MEIA_NOITE}` : ''}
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
