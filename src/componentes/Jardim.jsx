import { useEffect, useRef } from 'react'
import { calmo } from '../lib/ambiente'
import { estrela, sorteio } from '../lib/desenho'
import { quieto } from '../lib/movimento'
import { quandoPerto } from '../lib/perto'
import { texturiza } from '../lib/tinta'

const VERDES = ['#006b54', '#032915', '#0b8468']

/* Duas fileiras: a de trás é mais alta e clara, e se inclina menos.
   n: quantas plantas. forca: quanto se inclina. de e ate: altura, em parte da altura do jardim */
const fileiras = (largura) => [
  { n: Math.round(largura / 84), cores: ['#86b598', '#9cc4a6'], forca: 0.62, de: 0.72, ate: 0.95, flores: false },
  { n: Math.round(largura / 44), cores: VERDES, forca: 1, de: 0.3, ate: 0.78, flores: true },
]

/* Desenha o jardim dentro do svg e devolve as plantas que se inclinam */
function planta(svg) {
  const sorte = sorteio(29)
  const W = svg.clientWidth
  const H = svg.clientHeight
  let tudo = ''
  fileiras(W).forEach(({ n, cores, forca, de, ate, flores }) => {
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * W) / n + sorte() * 22 - 11
      const h = H * (de + sorte() * (ate - de))
      const cor = cores[i % cores.length]
      const folhas = Math.max(3, Math.floor(h / 28))
      let g = `<path d="M0 0Q${sorte() * 30 - 15} ${-h / 2} 0 ${-h}" stroke="${cor}" stroke-width="4" fill="none"/>`
      for (let k = 1; k <= folhas; k++) {
        let giro = k % 2 ? -32 : -148
        if (k === folhas) giro = -90
        g += `<use href="#folha" fill="${cor}" transform="translate(0 ${(-k * h) / folhas}) rotate(${giro}) scale(${(0.78 - (0.32 * k) / folhas).toFixed(2)})"/>`
      }
      if (flores && i % 3 === 1)
        g += `<g transform="translate(0 ${-h - 8})"><g class="flo"><path d="${estrela(9, 23, 11)}" fill="${i % 2 ? '#8f1d18' : '#d9822f'}"/><circle r="6.5" fill="#f1f4e0"/></g></g>`
      tudo += `<g class="pl" data-x="${x}" data-f="${forca}" style="transform:translate(${x}px,${H}px)"><g class="cre" style="--d:${((x / W) * 0.7 + sorte() * 0.35).toFixed(2)}s"><g class="bal" style="--a:${-(sorte() * 6).toFixed(1)}s">${g}</g></g></g>`
    }
  })
  svg.innerHTML = tudo
  svg.querySelectorAll('.flo').forEach((f) => texturiza(f))
  return [...svg.querySelectorAll('.pl')].map((e) => ({ e, x: Number(e.dataset.x), forca: Number(e.dataset.f), H }))
}

/* Jardim do fim da página. As plantas brotam quando aparecem, abrem caminho para o mouse ou o dedo,
   e as flores perto dele se abrem */
export default function Jardim() {
  const svg = useRef(null)
  useEffect(() => {
    const jardim = svg.current
    const secao = jardim.closest('section')
    let plantas = []
    const esquece = quandoPerto(jardim, () => {
      plantas = planta(jardim)
    })
    let largura = window.innerWidth
    const refaz = () => {
      if (window.innerWidth === largura) return
      largura = window.innerWidth
      if (plantas.length) plantas = planta(jardim)
    }

    /* x nulo solta todas */
    const inclina = (x) =>
      plantas.forEach((p) => {
        const d = x === null ? 999 : p.x - x
        const k = Math.max(0, 1 - Math.abs(d) / 250)
        const z = k * k * (3 - 2 * k)
        p.e.style.transform = `translate(${p.x}px,${p.H}px) rotate(${((d < 0 ? -1 : 1) * z * 30 * p.forca).toFixed(1)}deg)`
        p.e.classList.toggle('perto', k > 0.3)
      })
    let ultimo = null
    let quadro = 0
    let solta
    const vai = (x) => {
      ultimo = x
      if (!quadro)
        quadro = requestAnimationFrame(() => {
          quadro = 0
          inclina(ultimo)
        })
    }
    const move = (e) => {
      if (quieto()) return
      clearTimeout(solta)
      vai(e.clientX - jardim.getBoundingClientRect().left)
      if (e.pointerType !== 'mouse') solta = setTimeout(() => vai(null), 1600)
    }
    const sai = (e) => {
      if (e.pointerType === 'mouse') vai(null)
    }

    const olho = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) return
        jardim.classList.add('nasceu')
        olho.disconnect()
      },
      { threshold: 0.2 },
    )
    if (calmo) jardim.classList.add('nasceu')
    else olho.observe(jardim)
    secao.addEventListener('pointermove', move, { passive: true })
    secao.addEventListener('pointerdown', move, { passive: true })
    secao.addEventListener('pointerleave', sai)
    window.addEventListener('resize', refaz)
    return () => {
      esquece()
      olho.disconnect()
      clearTimeout(solta)
      cancelAnimationFrame(quadro)
      secao.removeEventListener('pointermove', move)
      secao.removeEventListener('pointerdown', move)
      secao.removeEventListener('pointerleave', sai)
      window.removeEventListener('resize', refaz)
    }
  }, [])
  return <svg id="jardim" ref={svg} aria-hidden="true" />
}
