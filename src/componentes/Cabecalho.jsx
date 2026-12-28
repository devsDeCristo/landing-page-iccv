import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { C1, C2 } from '../animacoes/comum'
import { calmo } from '../lib/ambiente'

const menu = [
  [
    ['#quem', 'Quem somos'],
    ['#cremos', 'No que cremos'],
    ['#palavra', 'Palavra'],
  ],
  [
    ['#programacao', 'Programação'],
    ['#projetos', 'Projetos'],
    ['#eventos', 'Eventos'],
    ['#contato', 'Contato'],
    ['#doar', 'Doar'],
  ],
]
const ALTURA_DA_ARTE = 404
const LARGURA_DA_LOGO = 1946
const FIM_DO_NOME = C2[C2.length - 1]

/* Barra do site. No topo da página a logo fica no centro e divide o menu; ao rolar, vai para a lateral e o nome se apaga
   letra por letra. A barra veste a cor da seção que passa por baixo dela (as cores ficam em estilos/17-...).
   doando: a página de doações está aberta. parte: nome mostrado no meio da barra no celular. */
export default function Cabecalho({ doando, doacoes, parte }) {
  const barra = useRef(null)
  const acoes = useRef(null)
  const doandoAgora = useRef(doando)
  const [aberto, setAberto] = useState(false)
  const [lendo, setLendo] = useState('')

  useLayoutEffect(() => {
    const cab = barra.current.parentElement
    const [logo, tx, l1, l2, cursor, g1, g2] = ['.logo', '.tx', '.l1', '.l2', '.cur', '#g1', '#g2'].map((s) => cab.querySelector(s))
    const rolagem = () => (doandoAgora.current ? (doacoes.current?.scrollTop ?? 0) : window.scrollY)
    const escala = () => parseFloat(getComputedStyle(cab).getPropertyValue('--lh')) / ALTURA_DA_ARTE

    /* máquina de escrever. pos: até onde o cursor está. Ele e o símbolo deslizam sem parar;
       só as letras aparecem e somem inteiras */
    let pos = window.scrollY < 48 ? FIM_DO_NOME : 0
    let relogio
    let passo
    let montado = true
    const corta = () => {
      const u = escala()
      const x = C2.filter((c) => c <= pos + 0.5).pop()
      tx.style.width = `${pos * u}px`
      l2.style.width = `${x * u}px`
      l1.style.width = `${Math.min(pos, C1.filter((c) => c <= x + 70).pop() * (x ? 1 : 0)) * u}px`
      cursor.style.setProperty('--k', Math.min(1, pos / C2[3]).toFixed(3))
    }
    const datilografa = (fim, espera) => {
      clearTimeout(relogio)
      cancelAnimationFrame(passo)
      if (calmo) {
        pos = fim
        corta()
        return
      }
      logo.classList.add('digita')
      const de = pos
      const dura = (fim ? 800 : 720) * Math.max(0.3, Math.abs(fim - de) / FIM_DO_NOME)
      let comeco
      const anda = (agora) => {
        comeco ??= agora + espera
        const q = Math.min(1, Math.max(0, (agora - comeco) / dura))
        pos = de + (fim - de) * (0.5 - Math.cos(Math.PI * q) / 2)
        corta()
        if (q < 1) passo = requestAnimationFrame(anda)
        else relogio = setTimeout(() => logo.classList.remove('digita'), fim ? 500 : 200)
      }
      passo = requestAnimationFrame(anda)
    }

    /* mede quanto a logo e as duas metades do menu precisam andar para ficarem centradas no topo */
    const mede = () => {
      const topo = cab.classList.contains('topo')
      const pronto = cab.classList.contains('pronto')
      cab.classList.remove('topo', 'pronto')
      const B = barra.current.getBoundingClientRect()
      const centro = B.left + B.width / 2
      const larga = window.innerWidth > 940
      let aumento = 1
      if (larga) {
        /* a logo encolhe se faltar espaço entre os dois lados do menu */
        const cabe = (2 * (B.width / 2 - 14 - Math.max(g1.offsetWidth, g2.offsetWidth) - 24)) / (LARGURA_DA_LOGO * escala())
        aumento = Math.max(0.7, Math.min(window.innerWidth > 1100 ? 1.24 : 1.04, cabe))
      }
      const w = LARGURA_DA_LOGO * escala() * aumento
      const meio = (q) => q.left + q.width / 2
      const poe = (nome, x) => cab.style.setProperty(nome, `${x.toFixed(1)}px`)
      poe('--lx', centro - w / 2 - (B.left + logo.offsetLeft))
      cab.style.setProperty('--ls', aumento)
      if (larga) {
        poe('--g1', (B.left + 14 + centro - w / 2) / 2 - meio(g1.getBoundingClientRect()))
        poe('--g2', (B.right - 14 + centro + w / 2) / 2 - meio(g2.getBoundingClientRect()))
      }
      cab.classList.toggle('topo', topo)
      corta()
      void cab.offsetWidth
      cab.classList.toggle('pronto', pronto)
    }

    const divide = () => {
      const y = rolagem()
      const topo = cab.classList.contains('topo')
      const novo = topo ? y < 48 : y < 10
      if (novo === topo) return
      cab.classList.toggle('topo', novo)
      datilografa(novo ? FIM_DO_NOME : 0, novo ? 320 : 60)
      if (!calmo && window.innerWidth > 940)
        g1.animate(
          [
            { opacity: 1, filter: 'blur(0)' },
            { opacity: 0, filter: 'blur(10px)', offset: 0.28 },
            { opacity: 0, filter: 'blur(10px)', offset: 0.62 },
            { opacity: 1, filter: 'blur(0)' },
          ],
          { duration: 950, easing: 'ease-in-out' },
        )
    }

    /* cor da barra e item do menu conforme a seção em leitura */
    const tom = () => {
      let sob = 'inicio'
      let emLeitura = ''
      document.querySelectorAll('section').forEach((s) => {
        const y = s.getBoundingClientRect().top
        if (y <= 92) sob = s.id
        if (y <= window.innerHeight * 0.42) emLeitura = s.id
      })
      if (window.scrollY < 48) {
        sob = 'inicio'
        emLeitura = ''
      }
      if (doandoAgora.current) {
        sob = 'doar'
        emLeitura = 'doar'
      }
      if (cab.dataset.s !== sob) cab.dataset.s = sob
      setLendo(emLeitura === 'agenda' ? 'programacao' : emLeitura)
    }

    const aoRolar = () => {
      divide()
      tom()
    }
    /* só a largura importa: no celular a altura muda quando a barra do navegador some, e medir ali cortaria a animação */
    let larguraAntes = window.innerWidth
    const aoRedimensionar = () => {
      if (window.innerWidth === larguraAntes) return
      larguraAntes = window.innerWidth
      mede()
    }
    acoes.current = { rolagem, aoRolar }
    cab.classList.toggle('topo', window.scrollY < 48)
    mede()
    tom()
    document.fonts.ready.then(() => montado && mede())
    /* a letra pode terminar de carregar depois, e o zoom pode mudar: se a largura do menu mudar, a posição é refeita */
    const partesDaBarra = [barra.current, g1, g2]
    const larguras = () => partesDaBarra.map((o) => o.offsetWidth).join()
    let larguraDasPartes = larguras()
    const regua = new ResizeObserver(() => {
      const agora = larguras()
      if (agora === larguraDasPartes) return
      larguraDasPartes = agora
      mede()
    })
    partesDaBarra.forEach((o) => regua.observe(o))
    /* capture: também escuta a rolagem de dentro da página de doações */
    window.addEventListener('scroll', aoRolar, { passive: true, capture: true })
    window.addEventListener('resize', aoRedimensionar)
    const quadro = requestAnimationFrame(() => requestAnimationFrame(() => cab.classList.add('pronto')))
    return () => {
      montado = false
      regua.disconnect()
      clearTimeout(relogio)
      cancelAnimationFrame(passo)
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', aoRolar, { capture: true })
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [doacoes])

  useLayoutEffect(() => {
    doandoAgora.current = doando
    acoes.current.aoRolar()
  }, [doando])

  /* no celular, o menu fecha ao tocar fora (sem acionar o que está embaixo), ao rolar e com Esc */
  useEffect(() => {
    if (!aberto) return undefined
    const deOnde = acoes.current.rolagem()
    const fora = (e) => {
      if (barra.current.contains(e.target)) return
      setAberto(false)
      const engole = (c) => {
        c.preventDefault()
        c.stopPropagation()
      }
      window.addEventListener('click', engole, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', engole, { capture: true }), 700)
    }
    const tecla = (e) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      setAberto(false)
      barra.current.querySelector('#menu').focus()
    }
    const rolou = () => {
      if (Math.abs(acoes.current.rolagem() - deOnde) > 24) setAberto(false)
    }
    window.addEventListener('pointerdown', fora, true)
    window.addEventListener('keydown', tecla, true)
    window.addEventListener('scroll', rolou, { passive: true, capture: true })
    return () => {
      window.removeEventListener('pointerdown', fora, true)
      window.removeEventListener('keydown', tecla, true)
      window.removeEventListener('scroll', rolou, { capture: true })
    }
  }, [aberto])

  const onde = doando ? 'Doar' : parte
  return (
    <header className="topo" data-s="inicio">
      <div className="barra" ref={barra}>
        <a className="logo" href="#inicio" aria-label="Igreja de Cristo Cidade Verde, início">
          <span className="tx" aria-hidden="true">
            <i className="l1" />
            <i className="l2" />
          </span>
          <i className="cur" aria-hidden="true" />
          <i className="sim" aria-hidden="true" />
        </a>
        <span id="onde" key={onde} className="muda" aria-hidden="true">
          {onde}
        </span>
        <button id="menu" aria-expanded={aberto} aria-controls="nav" onClick={() => setAberto(!aberto)}>
          {aberto ? 'Fechar' : 'Menu'}
        </button>
        <nav id="nav" aria-label="Principal" className={aberto ? 'aberto' : undefined}>
          {menu.map((grupo, i) => (
            <span className="g" id={`g${i + 1}`} key={grupo[0][0]}>
              {grupo.map(([endereco, nome]) => (
                <a
                  key={endereco}
                  href={endereco}
                  className={[endereco === '#doar' && 'doa', endereco === `#${lendo}` && 'aqui'].filter(Boolean).join(' ') || undefined}
                  onClick={() => setAberto(false)}
                >
                  {nome}
                </a>
              ))}
            </span>
          ))}
        </nav>
      </div>
    </header>
  )
}
