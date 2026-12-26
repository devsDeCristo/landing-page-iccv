import { chave, somaDias } from './tempo'

/* Tempos do calendário litúrgico: nome, cor da faixa e frase */
export const TEMPOS = {
  advento: {
    nome: 'Advento',
    cor: '#8a5cc0',
    frase: 'Quatro semanas de espera pela chegada de Jesus. A cor é o roxo, de preparo e esperança.',
  },
  natal: {
    nome: 'Tempo do Natal',
    cor: '#f4d27a',
    frase: 'Deus se fez gente e veio morar entre nós. As cores são o branco e o dourado, de festa e luz.',
  },
  comum: {
    nome: 'Tempo Comum',
    cor: '#5fae6e',
    frase: 'A fé que cresce no dia a dia, aprendendo com a vida de Jesus. A cor é o verde, de vida e crescimento.',
  },
  quaresma: {
    nome: 'Quaresma',
    cor: '#a65a99',
    frase: 'Quarenta dias de arrependimento e preparo para a Páscoa. A cor é o roxo, de recolhimento.',
  },
  santa: {
    nome: 'Semana Santa',
    cor: '#e0483e',
    frase: 'Os últimos passos de Jesus até a cruz. A cor é o vermelho, do sangue derramado por nós.',
  },
  pascoa: { nome: 'Tempo da Páscoa', cor: '#ffe3a0', frase: 'Cristo ressuscitou! Cinquenta dias de alegria, em branco e dourado.' },
  pentecostes: { nome: 'Pentecostes', cor: '#ff7a45', frase: 'O Espírito Santo é derramado sobre a Igreja. A cor é o vermelho, do fogo.' },
}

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

export function tempoLiturgico(d) {
  const ano = d.getFullYear()
  const p = pascoa(ano)
  const k = chave(d)
  const entre = (a, b) => k >= chave(somaDias(p, a)) && k <= chave(somaDias(p, b))
  if (k >= `${ano}-12-25` || k <= `${ano}-01-06`) return 'natal'
  if (k >= chave(inicioDoAdvento(ano))) return 'advento'
  if (entre(-46, -8)) return 'quaresma'
  if (entre(-7, -1)) return 'santa'
  if (entre(0, 48)) return 'pascoa'
  return entre(49, 49) ? 'pentecostes' : 'comum'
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

/* Estações no Brasil e as cores do que cai do céu em cada uma */
export const ESTACOES = {
  verao: { nome: 'Verão', cores: ['#f3ab3f', '#fff'] },
  outono: { nome: 'Outono', cores: ['#c98a3e', '#93481f', '#b5532c'] },
  inverno: { nome: 'Inverno', cores: ['#7ba0b3', '#4c7f9c'] },
  primavera: { nome: 'Primavera', cores: ['#e58a9c', '#f2b9c4', '#c04e6c'] },
}

export function estacaoDe(d) {
  const n = (d.getMonth() + 1) * 100 + d.getDate()
  if (n >= 1221 || n < 320) return 'verao'
  if (n < 621) return 'outono'
  return n < 922 ? 'inverno' : 'primavera'
}
