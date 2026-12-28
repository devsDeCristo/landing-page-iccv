import { useEffect, useRef } from 'react'
import desenhaSala from '../animacoes/sala'
import { calmo } from '../lib/ambiente'
import { links } from '../dados/igreja'
import { linkGoogleSala } from '../lib/convite'
import { preparaCanvas } from '../lib/desenho'
import { mix } from '../animacoes/comum'
import { quieto } from '../lib/movimento'
import { emRecesso, proximaQuarta, salaAbertaAgora, voltaMarcada } from '../lib/semana'
import { MEIA_NOITE } from '../lib/tempo'

/* O dia, das 5h à meia-noite, leva 30 segundos. A madrugada, com a casa fechada, passa em 4,5 e emenda no amanhecer */
function horaDoDia(segundos) {
  const s = segundos % 34.5
  if (s < 30) return mix(5, 24, s / 30)
  const m = Math.min(1, (s - 30) / 4.5)
  return 24 + 5 * m * m * (3 - 2 * m)
}

function estado(agora) {
  if (emRecesso('sala', agora)) return 'Em recesso por enquanto'
  if (salaAbertaAgora(agora)) return 'Aberta agora, até a meia-noite'
  if (agora.getDay() === 3) return 'Hoje, a partir das 5h'
  return `Toda quarta-feira, das 5h à ${MEIA_NOITE}`
}

export default function SalaDeOracao({ agora }) {
  const canvas = useRef(null)
  const relogio = useRef(null)
  const painel = useRef(null)
  const parada = emRecesso('sala', agora)

  useEffect(() => {
    let naTela = false
    let quadro = 0
    let inicio = 0
    const cena = (hora, t) => {
      const tela = preparaCanvas(canvas.current)
      if (!tela) return
      /* 900: o mesmo limite do CSS em que o painel desce para baixo da cena */
      const lugar = { empilhado: window.innerWidth <= 900, painel: painel.current.offsetLeft }
      relogio.current.textContent = desenhaSala(tela.x, tela.W, tela.H, hora, t, lugar)
    }
    const passo = (ms) => {
      if (!quieto()) cena(horaDoDia(Math.max(0, ms - inicio) / 1000), ms / 1000)
      if (naTela) quadro = requestAnimationFrame(passo)
    }
    const repouso = () => {
      if (!naTela || quieto()) cena(5.6, 0)
    }
    repouso()
    window.addEventListener('resize', repouso)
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
      window.removeEventListener('resize', repouso)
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
      <div className="vidro escuro painel" ref={painel}>
        <span className="st">
          <i />
          <span>{estado(agora)}</span>
        </span>
        <h3>Sala de Oração</h3>
        <p className="sub">Do alvorecer ao crepúsculo, para orar sem cessar.</p>
        {parada ? (
          <p>
            Estamos em recesso por enquanto. O dia fixo da sala é toda quarta-feira, das 5 da manhã à {MEIA_NOITE}. A volta será avisada no
            nosso Instagram.
          </p>
        ) : (
          <p>Toda quarta-feira, a sala fica aberta das 5 da manhã à {MEIA_NOITE}. Venha na hora que puder e fique o tempo que quiser.</p>
        )}
        <div className="acoes">
          {/* sem data de volta, não há o que marcar no calendário: o botão leva aos avisos */}
          {parada && !voltaMarcada ? (
            <a className="btn sol" href={links.instagram} target="_blank" rel="noopener">
              Ver avisos no Instagram
            </a>
          ) : (
            <a className="btn sol" href={linkGoogleSala(proximaQuarta(agora))} target="_blank" rel="noopener">
              Lembrar toda quarta
            </a>
          )}
          <a className="btn" href="#contato">
            Como chegar
          </a>
        </div>
      </div>
    </div>
  )
}
