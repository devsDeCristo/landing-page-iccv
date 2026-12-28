import { useSyncExternalStore } from 'react'
import { calmo } from './ambiente'

/* Animações pausadas: pelo botão de pausa, que fica guardado neste navegador, ou pela preferência do aparelho */
const ouvintes = new Set()
let parado = calmo
if (!import.meta.env.SSR) {
  try {
    parado = parado || localStorage.getItem('quieto') === '1'
  } catch {
    /* navegador sem armazenamento: começa em movimento */
  }
  document.documentElement.classList.toggle('quieto', parado)
}

export const quieto = () => parado

export function alternaMovimento() {
  parado = !parado
  document.documentElement.classList.toggle('quieto', parado)
  try {
    localStorage.setItem('quieto', parado ? '1' : '0')
  } catch {
    /* sem armazenamento, vale só para esta visita */
  }
  ouvintes.forEach((f) => f())
}

export const useQuieto = () =>
  useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    quieto,
    () => false,
  )
