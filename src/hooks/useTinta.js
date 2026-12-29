import { useEffect } from 'react'
import { quandoPerto } from '../lib/perto'
import { texturiza } from '../lib/tinta'

/* Pinta com luz e tinta granulada os desenhos de dentro do elemento. Só para desenhos que o React não refaz depois de prontos */
export function useTinta(alvo) {
  useEffect(() => quandoPerto(alvo.current, () => alvo.current && texturiza(alvo.current)), [alvo])
}
