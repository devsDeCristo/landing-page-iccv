import { useEffect } from 'react'
import { imagem } from '../lib/caminhos'

/* Cuida dos fundos e das animações das seções conforme elas se aproximam da tela */
export function useFundos() {
  useEffect(() => {
    let montado = true
    const olhos = []
    const olha = (alvos, f, opcoes) => {
      const olho = new IntersectionObserver((vistos) => vistos.forEach((v) => f(v, olho)), opcoes)
      alvos.forEach((a) => olho.observe(a))
      olhos.push(olho)
    }
    /* as animações de uma parte só andam quando ela está perto da tela */
    olha([...document.querySelectorAll('section')], (v) => v.target.classList.toggle('longe', !v.isIntersecting), {
      rootMargin: '200px 0px',
    })

    /* os fundos de cada seção são baixados um pouco antes de ela aparecer */
    olha(
      [...document.querySelectorAll('section, .base, footer')],
      (v, olho) => {
        if (!v.isIntersecting) return
        v.target.classList.add('com-fundo')
        olho.unobserve(v.target)
      },
      { rootMargin: '1500px 0px' },
    )

    const leve = window.innerWidth < 941 || navigator.connection?.saveData
    /* em tela larga, a versão grande da foto do topo entra depois que tudo carregou, se tiver o mesmo enquadramento da leve */
    const abre = async (nome) => {
      const i = new Image()
      i.src = imagem(nome)
      await i.decode()
      return i.naturalWidth / i.naturalHeight
    }
    const fotoGrande = async () => {
      try {
        const [a, b] = await Promise.all([abre('folhas-hero.webp'), abre('folhas-hero-max.webp')])
        if (montado && Math.abs(a - b) < 0.02)
          document
            .getElementById('inicio')
            .style.setProperty(
              '--hero',
              `url(${imagem('folhas-hero-max.webp')}) center/cover,url(${imagem('folhas-hero.webp')}) center/cover`,
            )
      } catch {
        /* fica a foto leve */
      }
    }
    if (!leve) {
      if (document.readyState === 'complete') fotoGrande()
      else window.addEventListener('load', fotoGrande, { once: true })
      /* fundos do Contato e da agenda: a versão grande entra, já pronta, quando a pessoa se aproxima da seção */
      ;[
        ['contato', 'acanto-max.webp'],
        ['agenda', 'tecido-agenda-max.webp'],
      ].forEach(([id, nome]) => {
        const secao = document.getElementById(id)
        olha(
          [secao],
          (v, olho) => {
            if (!v.isIntersecting) return
            olho.disconnect()
            abre(nome).then(
              () => secao.classList.add('nitida'),
              () => {},
            )
          },
          { rootMargin: '2200px 0px' },
        )
      })
    }
    return () => {
      montado = false
      olhos.forEach((o) => o.disconnect())
      window.removeEventListener('load', fotoGrande)
    }
  }, [])
}
