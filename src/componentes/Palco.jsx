import { useEffect, useRef } from 'react'
import { figs } from '../animacoes/comum'
import { calmo } from '../lib/ambiente'
import { preparaCanvas } from '../lib/desenho'
import { quieto } from '../lib/movimento'
import { quandoPerto } from '../lib/perto'

/* Animação em canvas. Em repouso mostra o quadro final; toca quando entra na tela e de novo ao clicar. */
export default function Palco({ id, rotulo, duracao, desenha }) {
  const botao = useRef(null)
  const toca = useRef(() => {})

  useEffect(() => {
    const canvas = botao.current.firstChild
    let inicio = null
    let quadro = 0
    let nova = true
    let montado = true
    let perto = false
    const pinta = (t) => {
      const tela = preparaCanvas(canvas)
      if (!tela) return
      tela.x.clearRect(0, 0, tela.W, tela.H)
      tela.x.save()
      desenha(tela.x, tela.W, tela.H, t)
      tela.x.restore()
    }
    const passo = (ms) => {
      if (quieto()) {
        quadro = 0
        pinta(duracao)
        return
      }
      if (inicio === null) inicio = ms
      const t = (ms - inicio) / 1000
      pinta(Math.min(duracao, t))
      quadro = t < duracao ? requestAnimationFrame(passo) : 0
    }
    const final = () => {
      if (montado && perto && !quadro) pinta(duracao)
    }
    toca.current = () => {
      if (calmo) return
      cancelAnimationFrame(quadro)
      inicio = null
      quadro = requestAnimationFrame(passo)
    }

    window.addEventListener('resize', final)
    const pecas = Object.values(figs)
    pecas.forEach((i) => i.addEventListener('load', final))
    const esquece = quandoPerto(botao.current, () => {
      perto = true
      final()
    })
    Promise.all(
      ['400 40px "Ms Madi"', '600 20px Montserrat', '700 60px Montserrat', '800 60px Montserrat'].map((f) => document.fonts.load(f)),
    ).then(final, () => {})

    const olho = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) {
          cancelAnimationFrame(quadro)
          quadro = 0
          nova = true
          final()
        } else if (nova) {
          if (v.intersectionRatio >= 0.55) {
            nova = false
            toca.current()
          } else pinta(0)
        }
      },
      { threshold: [0, 0.05, 0.3, 0.55, 0.8] },
    )
    if (!calmo) olho.observe(botao.current)

    return () => {
      montado = false
      esquece()
      cancelAnimationFrame(quadro)
      olho.disconnect()
      window.removeEventListener('resize', final)
      pecas.forEach((i) => i.removeEventListener('load', final))
    }
  }, [desenha, duracao])

  return (
    <button ref={botao} className="palco" id={id} aria-label={`Animação: ${rotulo} Tocar de novo`} onClick={() => toca.current()}>
      <canvas />
    </button>
  )
}
