/* Chama f uma vez, quando o elemento está a uma tela de aparecer: o que é pesado não disputa a abertura da página. Devolve como cancelar */
export function quandoPerto(alvo, f) {
  const olho = new IntersectionObserver(
    ([v]) => {
      if (!v.isIntersecting) return
      olho.disconnect()
      f()
    },
    { rootMargin: '900px 0px' },
  )
  olho.observe(alvo)
  return () => olho.disconnect()
}
