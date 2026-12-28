import { calmo } from '../lib/ambiente'
import { alternaMovimento, useQuieto } from '../lib/movimento'

/* Botão que pausa e retoma as animações. Some para quem já pediu menos movimento no aparelho */
export default function Pausar() {
  const parado = useQuieto()
  if (calmo) return null
  const rotulo = parado ? 'Retomar animações' : 'Pausar animações'
  return (
    <button className="pausar" type="button" aria-label={rotulo} title={rotulo} onClick={alternaMovimento}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={parado ? 'M8.5 6v12l10-6Z' : 'M7 6h3.5v12H7ZM13.5 6H17v12h-3.5Z'} />
      </svg>
    </button>
  )
}
