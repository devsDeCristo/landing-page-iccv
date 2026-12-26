import { useEffect, useRef } from 'react'
import { calmo } from '../lib/ambiente'

/* Chama desenha(segundos) a cada quadro enquanto o elemento observado estiver na tela.
   Com menos movimento, chama uma vez só, com animado = false. */
export function useQuadros(alvo, desenha) {
  const atual = useRef(desenha)
  useEffect(() => {
    atual.current = desenha
  })
  useEffect(() => {
    if (calmo) {
      atual.current(0, false)
      return undefined
    }
    let quadro = 0
    const passo = (ms) => {
      atual.current(ms / 1000, true)
      quadro = requestAnimationFrame(passo)
    }
    const olho = new IntersectionObserver(([v]) => {
      cancelAnimationFrame(quadro)
      if (v.isIntersecting) quadro = requestAnimationFrame(passo)
    })
    olho.observe(alvo.current)
    return () => {
      olho.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [alvo])
}
