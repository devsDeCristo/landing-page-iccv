import { useEffect, useRef, useState } from 'react'

const partes = [
  ['inicio', 'Início'],
  ['quem', 'Quem somos'],
  ['ano-1932', '1932'],
  ['ano-2002', '2002'],
  ['cremos', 'Firmados'],
  ['palavra', 'Palavra'],
  ['programacao', 'Programação'],
  ['sala', 'Sala de Oração'],
  ['agenda', 'Nossa agenda'],
  ['projetos', 'Projetos'],
  ['eventos', 'Eventos'],
  ['contato', 'Contato'],
]

/* Bolinhas laterais: marcam a parte em leitura e mostram o nome por um instante quando ela muda */
export default function Trilho({ onParte }) {
  const [atual, setAtual] = useState(0)
  const [anda, setAnda] = useState(false)
  const [rola, setRola] = useState(false)
  const anterior = useRef(null)

  useEffect(() => {
    const alvos = partes.map(([id]) => document.getElementById(id))
    let pedido = 0
    let some
    let para
    const marca = () => {
      pedido = 0
      let i = 0
      alvos.forEach((a, k) => {
        if (a.getBoundingClientRect().top <= window.innerHeight * 0.45) i = k
      })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) i = partes.length - 1
      if (i === anterior.current) return
      if (anterior.current !== null) {
        setAnda(true)
        clearTimeout(some)
        some = setTimeout(() => setAnda(false), 1500)
      }
      anterior.current = i
      setAtual(i)
      onParte(partes[i][1])
    }
    const pede = () => {
      if (!pedido) pedido = requestAnimationFrame(marca)
    }
    const aoRolar = () => {
      pede()
      setRola(true)
      clearTimeout(para)
      para = setTimeout(() => setRola(false), 900)
    }
    marca()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', pede)
    return () => {
      cancelAnimationFrame(pedido)
      clearTimeout(some)
      clearTimeout(para)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', pede)
    }
  }, [onParte])

  return (
    <nav
      className={['trilho', anda && 'anda', rola && 'rola'].filter(Boolean).join(' ')}
      id="trilho"
      data-c={partes[atual][0]}
      aria-label="Partes da página"
    >
      {partes.map(([id, nome], i) => (
        <a key={id} href={`#${id}`} aria-current={i === atual ? 'true' : undefined}>
          <i />
          <span>{nome}</span>
        </a>
      ))}
    </nav>
  )
}
