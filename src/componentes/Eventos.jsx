import { useEffect, useRef } from 'react'
import { artes } from '../dados/eventos'
import { links } from '../dados/igreja'
import { calmo } from '../lib/ambiente'
import { imagem } from '../lib/caminhos'
import { agoraEmFortaleza, chave, DIA_EM_MS } from '../lib/tempo'

/* Parede do cartaz da Conferência Alicerce: [x, y, largura, cor] de cada bloco */
const blocos = [
  [-40, 640, 170, '#0b8468'],
  [138, 640, 150, '#7fd3a8'],
  [296, 640, 190, '#d9c8a4'],
  [494, 640, 150, '#0b8468'],
  [20, 570, 130, '#7fd3a8'],
  [158, 570, 176, '#ffb163'],
  [342, 570, 130, '#0b8468'],
  [480, 570, 160, '#7fd3a8'],
  [100, 500, 150, '#d9c8a4'],
  [258, 500, 120, '#0b8468'],
  [386, 500, 150, '#7fd3a8'],
]
const CartazAlicerce = () => (
  <svg className="cartaz" viewBox="0 0 600 750" role="img" aria-label="Cartaz da Conferência Alicerce">
    <rect width="600" height="750" fill="#0b2b22" />
    <g fill="none" stroke="#f1f4e0" strokeOpacity=".16" strokeWidth="2">
      <path d="M300 480V60M180 480V130M420 480V130M60 480V240M540 480V240" />
      <circle cx="300" cy="480" r="150" />
      <circle cx="300" cy="480" r="270" />
      <circle cx="300" cy="480" r="390" />
    </g>
    <text x="300" y="205" textAnchor="middle" fontFamily="Ms Madi" fontSize="82" fill="#ffb163">
      Conferência
    </text>
    <text x="300" y="325" textAnchor="middle" fontFamily="Elsie" fontSize="136" fill="#f1f4e0">
      Alicerce
    </text>
    <text x="300" y="392" textAnchor="middle" fontFamily="Montserrat" fontWeight="500" fontSize="23" fill="#bdf1d6">
      1 Coríntios 3.11
    </text>
    {blocos.map(([x, y, largura, cor], i) => (
      <rect key={`${x} ${y}`} className="bl" style={{ '--d': `${-0.35 * i}s` }} x={x} y={y} width={largura} height="62" rx="5" fill={cor} />
    ))}
  </svg>
)

/* " · faltam 41 dias", " · é amanhã", " · acontecendo agora" ou null, quando já passou */
function contagem({ de, ate }) {
  if (import.meta.env.SSR) return null
  const hoje = chave(agoraEmFortaleza())
  if (hoje > ate) return null
  const falta = Math.round((Date.parse(de) - Date.parse(hoje)) / DIA_EM_MS)
  if (falta > 1) return ` · faltam ${falta} dias`
  return falta === 1 ? ' · é amanhã' : ' · acontecendo agora'
}

function Cartaz({ item }) {
  const falta = item.periodo && contagem(item.periodo)
  return (
    <figure className={item.deitada ? 'paisagem' : undefined} style={{ '--r': `${item.giro}deg`, '--fc': item.fita }}>
      {item.cartaz === 'alicerce' ? (
        <CartazAlicerce />
      ) : (
        <img src={imagem(item.arte)} alt={item.alt} width={item.largura} height={item.altura} draggable="false" />
      )}
      <figcaption>
        {item.titulo}
        {item.legenda && <small>{item.legenda}</small>}
        {item.quando && (
          <small>
            <b>{item.quando}</b>
            {falta}
          </small>
        )}
        {falta && (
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
  const passa = (d) => varal.current.scrollBy({ left: d * Math.min(460, window.innerWidth * 0.8), behavior: calmo ? 'auto' : 'smooth' })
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
              Ao longo
              <br />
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
        {artes.map((item) => (
          <Cartaz key={item.titulo} item={item} />
        ))}
      </div>
    </section>
  )
}
