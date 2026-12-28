import { useEffect, useRef } from 'react'
import { artes } from '../dados/eventos'
import { links } from '../dados/igreja'
import { calmo } from '../lib/ambiente'
import { imagem } from '../lib/caminhos'
import { agoraEmFortaleza, chave, DIA_EM_MS } from '../lib/tempo'

/* " · faltam 41 dias", " · é amanhã", " · acontecendo agora" ou null, quando já passou */
function contagem({ de, ate }) {
  if (import.meta.env.SSR) return null
  const hoje = chave(agoraEmFortaleza())
  if (hoje > ate) return null
  const falta = Math.round((Date.parse(de) - Date.parse(hoje)) / DIA_EM_MS)
  if (falta > 1) return ` · faltam ${falta} dias`
  return falta === 1 ? ' · é amanhã' : ' · acontecendo agora'
}

const jaPassou = ({ periodo }) => !import.meta.env.SSR && Boolean(periodo) && chave(agoraEmFortaleza()) > periodo.ate

function Cartaz({ item }) {
  return (
    <figure style={{ '--r': `${item.giro}deg`, '--fc': item.fita }}>
      <img
        loading="lazy"
        decoding="async"
        src={imagem(item.arte)}
        alt={item.alt}
        width={item.largura}
        height={item.altura}
        draggable="false"
      />
      <figcaption>
        {item.titulo}
        {item.legenda && <small>{item.legenda}</small>}
        {item.detalhe && <small>{item.detalhe}</small>}
        {item.quando && (
          <small>
            <b>{item.quando}</b>
            {contagem(item.periodo)}
          </small>
        )}
        {item.periodo && (
          <a className="btn ins" href={item.periodo.inscricao} target="_blank" rel="noopener">
            Ver o retiro e se inscrever
          </a>
        )}
      </figcaption>
    </figure>
  )
}

export default function Eventos() {
  const varal = useRef(null)
  const pego = useRef(null)
  const passa = (d) => varal.current.scrollBy({ left: d * Math.min(548, window.innerWidth * 0.8), behavior: calmo ? 'auto' : 'smooth' })
  /* no computador, o varal também anda arrastando com o mouse */
  useEffect(() => {
    const move = (e) => {
      if (pego.current) varal.current.scrollLeft = pego.current.rolagem - (e.clientX - pego.current.x)
    }
    const solta = () => {
      pego.current = null
      varal.current?.classList.remove('pega')
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', solta)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', solta)
    }
  }, [])
  return (
    <section id="eventos">
      <div className="w">
        <div className="cab vidro escuro painel" style={{ margin: '0' }}>
          <div>
            <h2 className="sobe">
              Ao longo <br />
              do ano
            </h2>
          </div>
          <div className="insc">
            <p>
              Retiro, conferência, cursilhos, Santa Ceia e outros encontros que marcam a nossa caminhada. As datas e as inscrições ficam no
              ICCV Eventos. Na primeira vez, é só criar o seu cadastro.
            </p>
            <a className="btn sol" href={links.eventos} target="_blank" rel="noopener">
              Ver datas e se inscrever
            </a>
          </div>
          <div className="setas">
            <button aria-label="Arte anterior" onClick={() => passa(-1)}>
              ←
            </button>
            <button aria-label="Próxima arte" onClick={() => passa(1)}>
              →
            </button>
          </div>
        </div>
      </div>
      <div
        className="varal"
        id="varal"
        ref={varal}
        tabIndex="0"
        role="region"
        aria-label="Artes de eventos"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return
          pego.current = { x: e.clientX, rolagem: varal.current.scrollLeft }
          varal.current.classList.add('pega')
        }}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
          e.preventDefault()
          passa(e.key === 'ArrowRight' ? 1 : -1)
        }}
      >
        {artes
          .filter((item) => !jaPassou(item))
          .map((item) => (
            <Cartaz key={item.titulo} item={item} />
          ))}
      </div>
    </section>
  )
}
