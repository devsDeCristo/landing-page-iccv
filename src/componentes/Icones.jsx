/* Desenhos reaproveitados no site inteiro com <use href="#e4" /> (estrela) e <use href="#folha" /> */
export default function Icones() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <path id="e4" d="M0-1Q.13-.13 1 0Q.13.13 0 1Q-.13.13-1 0Q-.13-.13 0-1Z" />
        <g id="folha">
          <path d="M0 0C16-26 56-27 82 0C56 27 16 26 0 0Z" />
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
