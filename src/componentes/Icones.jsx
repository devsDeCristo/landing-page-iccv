/* Desenhos reaproveitados no site inteiro: estrela (#e4), folha (#folha, ou #folha-g com tinta)
   e as camadas de luz e tinta usadas em src/lib/tinta.js e na flor dos 14 pontos */
export default function Icones() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <path id="e4" d="M0-1Q.13-.13 1 0Q.13.13 0 1Q-.13.13-1 0Q-.13-.13 0-1Z" />
        <pattern id="grao-svg" patternUnits="userSpaceOnUse" width="159" height="159">
          <image id="grao-img" width="159" height="159" />
        </pattern>
        <linearGradient id="luz-svg" x1=".15" y1="0" x2=".8" y2="1">
          <stop offset="0" stopColor="#fffae2" stopOpacity=".28" />
          <stop offset=".45" stopColor="#807a60" stopOpacity="0" />
          <stop offset="1" stopColor="#03181e" stopOpacity=".42" />
        </linearGradient>
        <radialGradient id="fundo-flor" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="200">
          <stop offset=".36" stopColor="#02140f" stopOpacity=".62" />
          <stop offset=".6" stopColor="#02140f" stopOpacity="0" />
          <stop offset=".72" stopColor="#fffae2" stopOpacity="0" />
          <stop offset="1" stopColor="#fffae2" stopOpacity=".3" />
        </radialGradient>
        <radialGradient id="sombra-flor" gradientUnits="userSpaceOnUse" cx="3" cy="5" r="84">
          <stop offset=".7" stopColor="#02140f" stopOpacity=".6" />
          <stop offset="1" stopColor="#02140f" stopOpacity="0" />
        </radialGradient>
        <g id="folha-g">
          <use href="#folha" />
          <path d="M0 0C16-26 56-27 82 0C56 27 16 26 0 0Z" fill="url(#grao-svg)" />
        </g>
        <g id="folha">
          <path d="M0 0C16-26 56-27 82 0C56 27 16 26 0 0Z" />
          <path d="M0 0H82C56 27 16 26 0 0Z" fill="#02180f" fillOpacity=".2" />
          <path
            d="M4 0H72M18 0Q26-7 32-14M34 0Q43-7 48-13M50 0Q57-5 61-9M18 0Q26 7 32 14M34 0Q43 7 48 13M50 0Q57 5 61 9"
            fill="none"
            stroke="#fff"
            strokeOpacity=".35"
            strokeWidth="1.4"
          />
        </g>
      </defs>
    </svg>
  )
}
