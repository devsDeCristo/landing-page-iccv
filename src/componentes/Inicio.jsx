import { useLayoutEffect, useRef } from 'react'
import { useTinta } from '../hooks/useTinta'
import Pausar from './Pausar'
import QuadroEncontro from './QuadroEncontro'

/* fonte Cinzel Decorative: maiúscula sai enfeitada, minúscula sai simples. AJUSTE: distância até a letra seguinte */
const BEM_VINDO = [...'BeM-viNdO']
const AJUSTE = { 0: -10, 3: -50, 7: 15 }

/* Estrelas nas bordas da tela: --x ou --r (esquerda ou direita), --y (altura), --t (tamanho), --a (atraso).
   Com "cel", ela também aparece no celular, com as medidas terminadas em c */
const estrelas = [
  { cel: true, '--x': '2%', '--y': '210px', '--t': '32px', '--xc': '6%', '--yc': '112px', '--tc': '15px' },
  { '--x': '4.6%', '--y': '264px', '--t': '14px', '--a': '-2s' },
  { '--x': '1.8%', '--y': '610px', '--t': '20px', '--a': '-3.4s' },
  { cel: true, '--r': '2.4%', '--y': '140px', '--t': '24px', '--a': '-1.2s', '--rc': '7%', '--yc': '106px', '--tc': '11px' },
  { '--r': '1.6%', '--y': '196px', '--t': '12px', '--a': '-4s' },
  { '--r': '2.6%', '--y': '700px', '--t': '26px', '--a': '-2.7s' },
]

function Estrela({ classe, medidas }) {
  const svg = useRef(null)
  useTinta(svg)
  return (
    <svg ref={svg} className={classe} style={medidas} viewBox="-1 -1 2 2" aria-hidden="true">
      <use href="#e4" />
    </svg>
  )
}

/* o Bem-vindo já vem escrito no HTML e começa a se animar antes do React. Guarda quando, para ele continuar em vez de recomeçar */
const comecou = import.meta.env.SSR ? null : document.querySelector('#inicio h1 span')?.getAnimations()[0]?.startTime

export default function Inicio() {
  const titulo = useRef(null)
  useLayoutEffect(() => {
    if (comecou == null) return
    titulo.current.getAnimations({ subtree: true }).forEach((a) => {
      a.startTime = comecou
    })
  }, [])
  return (
    <section id="inicio">
      <div className="f" aria-hidden="true"></div>
      {estrelas.map(({ cel, ...medidas }) => (
        <Estrela key={medidas['--y']} classe={cel ? 'estb cel' : 'estb'} medidas={medidas} />
      ))}
      <div className="w">
        <h1 ref={titulo}>
          <b className="so-leitor">Bem-vindo à Igreja de Cristo Cidade Verde, em Nova Parnamirim</b>
          {BEM_VINDO.map((letra, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i, '--c': AJUSTE[i] }}>
              {letra}
            </span>
          ))}
          <div className="mao" aria-hidden="true">
            <Estrela classe="estq" />
            <Estrela classe="estq" />
            que bom ter você aqui
          </div>
        </h1>
        <div className="pe">
          <div className="vidro escuro painel">
            <p className="convite">
              Somos a Igreja de Cristo <br />
              Cidade&nbsp;Verde, em Nova&nbsp;Parnamirim.
            </p>
            <p>Venha como está. Há um lugar para você à mesa.</p>
            <div className="acoes">
              <a className="btn sol" id="ver-semana" href="#programacao">
                Ver a semana
              </a>
              <a className="btn" href="#contato">
                Como chegar
              </a>
            </div>
          </div>
          <QuadroEncontro />
        </div>
        <Pausar />
      </div>
    </section>
  )
}
