import { useEffect, useRef } from 'react'
import desenhaSala from '../animacoes/sala'
import { calmo } from '../lib/ambiente'
import { linkGoogleSala } from '../lib/convite'
import { preparaCanvas } from '../lib/desenho'
import { proximaQuarta, salaAbertaAgora } from '../lib/semana'
import { MEIA_NOITE } from '../lib/tempo'

/* O dia inteiro, das 5h à meia-noite, passa em 21 segundos, com 3 de pausa */
const horaDoDia = (s) => (s % 24 < 21 ? 5 + (19 * (s % 24)) / 21 : 24)

function estado(agora) {
  if (salaAbertaAgora(agora)) return 'Aberta agora, até a meia-noite'
  if (agora.getDay() === 3) return 'Hoje, a partir das 5h'
  return `Toda quarta-feira, das 5h à ${MEIA_NOITE}`
}

export default function SalaDeOracao({ agora }) {
  const canvas = useRef(null)
  const relogio = useRef(null)

  useEffect(() => {
    let naTela = false
    let quadro = 0
    let inicio = 0
    const cena = (hora, t) => {
      const tela = preparaCanvas(canvas.current)
      if (tela) relogio.current.textContent = desenhaSala(tela.x, tela.W, tela.H, hora, t)
    }
    const passo = (ms) => {
      cena(horaDoDia(Math.max(0, ms - inicio) / 1000), ms / 1000)
      if (naTela) quadro = requestAnimationFrame(passo)
    }
    const parada = () => {
      if (!naTela) cena(5.6, 0)
    }
    parada()
    window.addEventListener('resize', parada)
    const olho = new IntersectionObserver(
      ([v]) => {
        cancelAnimationFrame(quadro)
        naTela = v.isIntersecting
        if (!naTela) return
        inicio = performance.now()
        quadro = requestAnimationFrame(passo)
      },
      { threshold: 0.12 },
    )
    if (!calmo) olho.observe(canvas.current)
    return () => {
      naTela = false
      cancelAnimationFrame(quadro)
      olho.disconnect()
      window.removeEventListener('resize', parada)
    }
  }, [])

  return (
    <div className={`sala${salaAbertaAgora(agora) ? ' aberta' : ''}`} id="sala">
      <canvas
        id="dia-sala"
        ref={canvas}
        role="img"
        aria-label="Animação: o dia passa do amanhecer à noite enquanto pessoas entram e saem de uma casa que mantém a luz acesa"
      />
      <div className="rel" aria-hidden="true">
        <span ref={relogio}>05:30</span>
      </div>
      <div className="vidro escuro painel">
        <span className="st">
          <i />
          <span>{estado(agora)}</span>
        </span>
        <h3>
          <span className="mao">Sala de</span> Oração
        </h3>
        <p className="sub">Do alvorecer ao crepúsculo, para orar sem cessar.</p>
        <p>Toda quarta-feira, a sala fica aberta das 5 da manhã à {MEIA_NOITE}. Venha na hora que puder e fique o tempo que quiser.</p>
        <div className="acoes">
          <a className="btn sol" href={linkGoogleSala(proximaQuarta(agora))} target="_blank" rel="noopener">
            Lembrar toda quarta
          </a>
          <a className="btn" href="#contato">
            Como chegar
          </a>
        </div>
      </div>
    </div>
  )
}
