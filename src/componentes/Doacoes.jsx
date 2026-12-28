import { useEffect, useRef, useState } from 'react'
import { PIX, QR, QR_LADO, QUEM_RECEBE } from '../dados/doacao'
import { CNPJ } from '../dados/igreja'
import { useTinta } from '../hooks/useTinta'
import { copia } from '../lib/ambiente'
import { fecha } from '../lib/rota'

/* [x, y, giro, escala, cor] de cada folha do broto */
const folhas = [
  [211, 258, -68, 1, '#0b8468'],
  [214, 226, 64, 1, '#7fd3a8'],
  [213, 186, -58, 0.95, '#006b54'],
  [209, 150, 56, 0.86, '#0b8468'],
  [210, 118, -44, 0.74, '#7fd3a8'],
  [210, 90, 6, 0.82, '#006b54'],
]

function Broto() {
  const svg = useRef(null)
  useTinta(svg)
  return (
    <svg className="broto-d" ref={svg} viewBox="0 0 420 340" aria-hidden="true">
      <defs>
        <clipPath id="chao-doa">
          <path d="M-210-200H210V0H-210Z" />
        </clipPath>
      </defs>
      <g transform="translate(210 300)" clipPath="url(#chao-doa)">
        <g className="raios">
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${i * 20 - 90})`}
              d="M0-96C-17-120-15-146 0-164C15-146 17-120 0-96Z"
              fill={i % 2 ? '#ffb163' : '#f08f3c'}
            />
          ))}
        </g>
        <path d="M-84 0a84 84 0 0 1 168 0Z" fill="#ffb163" />
      </g>
      <path
        className="haste"
        d="M210 302C204 250 220 214 211 168C205 136 212 112 210 84"
        fill="none"
        stroke="#006b54"
        strokeWidth="7"
        strokeLinecap="round"
        pathLength="100"
      />
      {folhas.map(([x, y, giro, escala, cor], i) => (
        <g key={y} transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
          <g className="fo" style={{ '--n': i + 1 }}>
            <path d="M0 0C-26-14-30-52 0-84C30-52 26-14 0 0Z" fill={cor} />
            <path
              d="M0-4V-66M0-24l-11-12M0-24l11-12M0-42l-9-10M0-42l9-10"
              stroke="#ffffff66"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}
      <path d="M24 302h372" stroke="#006b54" strokeWidth="7" strokeLinecap="round" />
      <path d="M60 320h70M168 320h120M318 320h40" stroke="#c25f14" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/* Desenho do QR Code com margem de 4 módulos */
function CodigoQr() {
  const lado = QR_LADO + 8
  return (
    <svg
      className="qr"
      viewBox={`-4 -4 ${lado} ${lado}`}
      role="img"
      aria-label={`QR Code do Pix da ${QUEM_RECEBE}`}
      shapeRendering="crispEdges"
    >
      <path fill="#fffdf6" d={`M-4-4h${lado}v${lado}h-${lado}z`} />
      <path fill="#032915" d={QR} />
    </svg>
  )
}

/* Página de doações (#doar). Fica por baixo da barra do site, que continua funcionando */
export default function Doacoes({ aberta, ref }) {
  const codigo = useRef(null)
  const [copiado, setCopiado] = useState(false)
  const [porExtenso, setPorExtenso] = useState(false)
  const [aviso, setAviso] = useState('')
  useEffect(() => {
    const pagina = ref.current
    if (!aberta) {
      if (pagina.open) pagina.close()
      return undefined
    }
    if (!pagina.open) pagina.show()
    pagina.scrollTop = 0
    const tecla = (e) => {
      if (e.key === 'Escape') fecha('#contato')
    }
    window.addEventListener('keydown', tecla)
    return () => {
      window.removeEventListener('keydown', tecla)
      setAviso('')
    }
  }, [aberta, ref])
  useEffect(() => {
    if (!copiado) return undefined
    const volta = setTimeout(() => setCopiado(false), 4000)
    return () => clearTimeout(volta)
  }, [copiado])
  const copiaPix = async () => {
    if (await copia(PIX, ref.current)) {
      setCopiado(true)
      setAviso('Agora cole no aplicativo do seu banco, em Pix copia e cola.')
      return
    }
    setPorExtenso(true)
    setAviso('Não foi possível copiar sozinho. Selecione o código abaixo e copie.')
    requestAnimationFrame(() => window.getSelection().selectAllChildren(codigo.current))
  }
  return (
    <dialog id="doacoes" aria-labelledby="dt" ref={ref}>
      <div className="dgrade">
        <div className="dtxt">
          <h2 id="dt">Ajude a manter esta obra</h2>
          <p>
            O que Deus faz em Cidade Verde passa também pelas mãos de quem contribui. A sua oferta, de qualquer valor, ajuda a manter os
            cultos, o ensino da Bíblia, a oração e os projetos da igreja.
          </p>
          <blockquote>
            Cada um contribua segundo propôs no seu coração; não com tristeza, ou por necessidade; porque Deus ama ao que dá com alegria.
            <cite>2 Coríntios 9.7</cite>
          </blockquote>
          <Broto />
        </div>
        <div className="vidro claro painel dpix">
          <h3>Doe por Pix</h3>
          <p className="dpc">Abra o aplicativo do seu banco, escolha Pix e aponte a câmera para o código.</p>
          <p className="dcel">
            Copie o código e, no aplicativo do seu banco, escolha <b>Pix copia e cola</b>.
          </p>
          <div className="qrc">
            <CodigoQr />
          </div>
          <button className={`btn${copiado ? ' ok' : ''}`} id="dcopia" onClick={copiaPix}>
            {copiado ? 'Código copiado' : 'Copiar código Pix'}
          </button>
          <div id="dmsg" role="status">
            {aviso}
          </div>
          <details open={porExtenso} onToggle={(e) => setPorExtenso(e.currentTarget.open)}>
            <summary>Ver o código por extenso</summary>
            <code ref={codigo}>{PIX}</code>
          </details>
          <dl>
            <div>
              <dt>Quem recebe</dt>
              <dd>{QUEM_RECEBE}</dd>
            </div>
            <div>
              <dt>CNPJ da igreja</dt>
              <dd>{CNPJ}</dd>
            </div>
          </dl>
          <p className="dconf">
            Antes de confirmar, veja se o nome da igreja aparece na tela do seu banco. Ele pode vir cortado, como “IGREJA DE CRISTO NO
            BRASI”.
          </p>
        </div>
      </div>
      <p className="dfim">
        Obrigado por <span className="mao">cuidar com a gente</span>
      </p>
      <button className="btn" id="dvolta" onClick={() => fecha('#contato')}>
        Voltar ao site
      </button>
    </dialog>
  )
}
