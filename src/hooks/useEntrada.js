import { useEffect } from 'react'

/* Os blocos com a classe "sobe" aparecem com movimento quando entram na tela */
export function useEntrada() {
  useEffect(() => {
    const olho = new IntersectionObserver(
      (vistos) =>
        vistos.forEach((v) => {
          if (!v.isIntersecting) return
          v.target.classList.add('ok')
          olho.unobserve(v.target)
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    document.querySelectorAll('.sobe').forEach((e) => olho.observe(e))
    return () => olho.disconnect()
  }, [])
}
