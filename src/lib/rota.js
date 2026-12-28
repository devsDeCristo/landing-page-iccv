import { useSyncExternalStore } from 'react'

/* O site é uma página só. As leituras (#ler-...) e as doações (#doar) abrem por cima dela,
   têm endereço próprio e entram no histórico: o voltar do navegador fecha e devolve a pessoa ao mesmo ponto. */
const ouvintes = new Set()
const avisa = () => ouvintes.forEach((f) => f())
const porCima = (h) => h === '#doar' || h.startsWith('#ler-')

let anterior = import.meta.env.SSR ? '' : window.location.hash
/* verdadeiro quando a página de cima foi aberta por um clique aqui dentro, e não por um link direto */
let abriuAqui = false

if (!import.meta.env.SSR)
  window.addEventListener('hashchange', () => {
    const agora = window.location.hash
    if (porCima(agora) && !porCima(anterior)) abriuAqui = true
    if (!porCima(agora)) abriuAqui = false
    anterior = agora
    avisa()
  })

export const useRota = () =>
  useSyncExternalStore(
    (f) => {
      ouvintes.add(f)
      return () => ouvintes.delete(f)
    },
    () => window.location.hash,
    () => '',
  )

/* Abre uma página por cima. Se já houver uma aberta, troca sem criar outro passo no histórico */
export function abre(endereco) {
  if (window.location.hash === endereco) return
  if (porCima(window.location.hash)) troca(endereco)
  else window.location.hash = endereco
}

export function troca(endereco) {
  window.history.replaceState(null, '', endereco)
  anterior = endereco
  avisa()
}

/* Fecha a página de cima. volta: para onde o endereço aponta quando a pessoa chegou por link direto */
export function fecha(volta) {
  if (!porCima(window.location.hash)) return
  if (abriuAqui) {
    abriuAqui = false
    window.history.back()
  } else troca(volta)
}
