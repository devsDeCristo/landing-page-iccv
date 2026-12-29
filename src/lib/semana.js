import { cancelados, encontros, especiais, recesso } from '../dados/agenda'
import { chave, DIA_EM_MS, diaBarraMes, DIAS, inicioNaSemana, MESES, minutoDaSemana, soDia, somaDias, somaMinutos } from './tempo'

const SEMANA = 10080
const DURACAO_PADRAO = 120

const noRecesso = (data) => data >= recesso.de && (!recesso.ate || data <= recesso.ate)
const parado = (encontro, data) => recesso.artes.includes(encontro.arte) && noRecesso(data)

/* Diz se o encontro com esta arte está em recesso hoje */
export const emRecesso = (arte, agora) => parado({ arte }, chave(agora))

/* Diz se um encontro acontece na data (ano-mês-dia), respeitando o recesso, os cancelamentos e o revezamento */
export function aconteceEm(encontro, data) {
  if (parado(encontro, data) || cancelados.some((c) => c.data === data && c.arte === encontro.arte)) return false
  if (!encontro.desde) return true
  const n = Math.round((Date.parse(data) - Date.parse(encontro.desde)) / DIA_EM_MS)
  return n >= 0 && n % (encontro.cadaDias || 7) === 0
}

/* Como o encontro aparece na semana da tela. nota: linha pequena embaixo do nome. fora: não acontece nesta semana.
   A Sala de Oração e os quinzenais ficam na lista mesmo quando não acontecem; os outros somem */
function naSemana(e, data) {
  const cancelado = cancelados.find((c) => c.data === data && c.arte === e.arte)
  if (cancelado) return { ...e, fora: true, nota: 'Não haverá nesta semana', texto: cancelado.texto }
  if (aconteceEm(e, data)) return e.cadaDias ? { ...e, nota: 'Quinzenal, nesta quinta' } : e
  if (e.cadaDias) {
    if (parado(e, data)) return { ...e, fora: true, nota: 'Quinzenal, em recesso', texto: `${e.texto} Em recesso por enquanto.` }
    let proxima = Date.parse(e.desde)
    while (proxima < Date.parse(data)) proxima += e.cadaDias * DIA_EM_MS
    return { ...e, fora: true, nota: `Quinzenal, próximo em ${diaBarraMes(new Date(proxima).toISOString().slice(0, 10))}` }
  }
  if (e.arte !== 'sala') return null
  return {
    ...e,
    fora: true,
    nota: 'Em recesso',
    texto: 'Em recesso por enquanto. O dia fixo é toda quarta-feira, das 5 da manhã à meia-noite. A volta será avisada no nosso Instagram.',
  }
}

/* A semana que aparece na tela: os encontros de sempre, com a data especial no lugar dos encontros daquele dia */
export function semanaDaTela(agora) {
  const hoje = soDia(agora)
  let lista = encontros.map((e) => naSemana(e, chave(somaDias(hoje, (e.dia - hoje.getDay() + 7) % 7)))).filter(Boolean)
  especiais.forEach((o) => {
    const d = new Date(`${o.data}T00:00`)
    const n = Math.round((d - hoje) / DIA_EM_MS)
    if (n < 0 || n > 6 || !o.hora || !o.arteEmPe) return
    lista = lista.filter((e) => e.dia !== d.getDay())
    lista.push({ dia: d.getDay(), hora: o.hora, titulo: o.titulo, arte: o.arteEmPe, texto: o.aviso || o.texto })
  })
  return lista.sort((a, b) => a.dia - b.dia)
}

/* Posição do próximo encontro dentro da semana da tela */
export function proximoDaSemana(semana, agora) {
  const falta = (e) => (inicioNaSemana(e) - minutoDaSemana(agora) + SEMANA) % SEMANA
  return Math.max(0, semana.indexOf(semana.filter((e) => !e.fora).sort((a, b) => falta(a) - falta(b))[0]))
}

/* Próxima data de cada encontro que se reveza. antes: nenhum deles começou ainda. pausa: o recesso alcança a primeira data de todos */
export function revezamento(agora) {
  const hoje = Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate())
  const lista = encontros
    .filter((e) => e.cadaDias)
    .map((e) => {
      let quando = Date.parse(e.desde)
      while (quando < hoje) quando += e.cadaDias * DIA_EM_MS
      const d = new Date(quando)
      return { titulo: e.titulo, quando, data: `${d.getUTCDate()} de ${MESES[d.getUTCMonth()].toLowerCase()}` }
    })
    .sort((a, b) => a.quando - b.quando)
  const todos = encontros.filter((e) => e.cadaDias)
  return { lista, antes: todos.every((e) => Date.parse(e.desde) > hoje), pausa: todos.every((e) => parado(e, e.desde)) }
}

/* O que mostrar no quadro do início.
   tipo: 'aberto' (hoje, sem horário definido), 'agora' (acontecendo), 'especial' ou 'semana' (o que vem primeiro) */
export function situacao(agora) {
  const m = minutoDaSemana(agora)
  const hoje = chave(agora)
  const salaAberta = salaAbertaAgora(agora)
  const temEspecial = (data) => especiais.some((o) => o.data === data)

  const semHora = especiais.find((o) => !o.hora && o.data === hoje)
  if (semHora) return { encontro: semHora, salaAberta, tipo: 'aberto', quando: 'Hoje' }

  const marcados = especiais.filter((o) => o.hora).map((o) => ({ encontro: o, inicio: new Date(`${o.data}T${o.hora}`) }))
  const especialAgora = marcados.find((o) => agora >= o.inicio && agora < somaMinutos(o.inicio, o.encontro.duracao || 180))
  if (especialAgora) return { encontro: especialAgora.encontro, salaAberta, tipo: 'agora' }

  const emAndamento = encontros.find(
    (e) => !e.fim && (m - inicioNaSemana(e) + SEMANA) % SEMANA < DURACAO_PADRAO && !temEspecial(hoje) && aconteceEm(e, hoje),
  )
  if (emAndamento) return { encontro: emAndamento, salaAberta, tipo: 'agora' }

  const daSemana = encontros.map((e) => {
    let falta = (inicioNaSemana(e) - m + SEMANA) % SEMANA || SEMANA
    const data = () => chave(somaMinutos(agora, falta))
    /* procura por até um ano: no recesso sem data de volta não há próxima data, e a busca travaria a página */
    while (falta < SEMANA * 53 && (temEspecial(data()) || !aconteceEm(e, data()))) falta += SEMANA
    return { encontro: e, falta, tipo: 'semana' }
  })
  const deData = marcados
    .map((o) => ({ encontro: o.encontro, falta: Math.ceil((o.inicio - agora) / 6e4), tipo: 'especial' }))
    .filter((o) => o.falta > 0)
  const vem = [...daSemana, ...deData].sort((a, b) => a.falta - b.falta)[0]
  const inicio = somaMinutos(agora, vem.falta)
  return { encontro: vem.encontro, salaAberta, tipo: vem.tipo, inicio, quando: chave(inicio) === hoje ? 'Hoje' : DIAS[inicio.getDay()] }
}

/* A Sala de Oração funciona às quartas, das 5h à meia-noite */
export const salaAbertaAgora = (agora) => agora.getDay() === 3 && agora.getHours() >= 5 && !emRecesso('sala', agora)

/* Próxima quarta em que ainda dá para marcar a Sala de Oração. No recesso, a primeira depois da volta */
export function proximaQuarta(agora) {
  const base = emRecesso('sala', agora) && recesso.ate ? somaDias(new Date(`${recesso.ate}T12:00`), 1) : agora
  return somaDias(base, (3 - base.getDay() + 7) % 7 || (salaAbertaAgora(agora) ? 7 : 0))
}
export const voltaMarcada = Boolean(recesso.ate)
