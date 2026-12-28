import { chave, somaDias } from './tempo'

/* Domingo de Páscoa, pelo cálculo de Meeus */
export function pascoa(ano) {
  const a = ano % 19
  const b = Math.floor(ano / 100)
  const c = ano % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const g = Math.floor((8 * b + 13) / 25)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return new Date(ano, Math.floor(n / 31) - 1, (n % 31) + 1)
}

/* Quarto domingo antes do Natal */
function inicioDoAdvento(ano) {
  const natal = new Date(ano, 11, 25)
  return somaDias(natal, -(natal.getDay() || 7) - 21)
}

/* Dias marcados com estrela no calendário: { 'ano-mês-dia': nome } */
export function festas(ano) {
  const p = pascoa(ano)
  return Object.fromEntries(
    [
      [new Date(ano, 0, 6), 'Epifania'],
      [somaDias(p, -46), 'Início da Quaresma'],
      [somaDias(p, -7), 'Domingo de Ramos'],
      [somaDias(p, -2), 'Sexta-feira da Paixão'],
      [p, 'Páscoa'],
      [somaDias(p, 39), 'Ascensão do Senhor'],
      [somaDias(p, 49), 'Pentecostes'],
      [somaDias(p, 56), 'Domingo da Trindade'],
      [new Date(ano, 9, 31), 'Dia da Reforma'],
      [inicioDoAdvento(ano), 'Início do Advento'],
      [new Date(ano, 11, 25), 'Natal'],
    ].map(([d, nome]) => [chave(d), nome]),
  )
}
