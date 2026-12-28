import { encontros, especiais, periodos } from '../dados/agenda'
import { aconteceEm } from './semana'
import { tempoLiturgico } from './liturgia'
import { chave, DIAS, DIAS_CURTOS, horaCurta, MEIA_NOITE, MESES, soDia, somaDias } from './tempo'

/* Dias do mês que está a tantos meses de distância de hoje */
export function diasDoMes(agora, distancia) {
  const primeiro = new Date(agora.getFullYear(), agora.getMonth() + distancia, 1)
  const total = new Date(primeiro.getFullYear(), primeiro.getMonth() + 1, 0).getDate()
  return Array.from({ length: total }, (_, i) => new Date(primeiro.getFullYear(), primeiro.getMonth(), i + 1))
}

/* Dias da grade. No mês atual ela começa na semana de hoje e segue pelo mês seguinte até completar pelo menos quatro semanas */
export function diasDaGrade(dias, agora, distancia) {
  if (distancia !== 0) return dias
  const inicio = somaDias(soDia(agora), -agora.getDay())
  const semanas = Math.max(4, Math.ceil((Math.round((dias[dias.length - 1] - inicio) / 864e5) + 1) / 7))
  return Array.from({ length: semanas * 7 }, (_, i) => somaDias(inicio, i))
}

/* 19h30, ou "5h à meia-noite" para a Sala de Oração */
export const horario = (e) => (e.fim ? `5h à ${MEIA_NOITE}` : horaCurta(e.hora))

/* Os quatro próximos encontros, a partir de agora */
export function proximosEncontros(agora) {
  const lista = []
  const hoje = soDia(agora)
  const minutos = agora.getHours() * 60 + agora.getMinutes()
  for (let i = 0; i < 60 && lista.length < 4; i++) {
    const d = somaDias(hoje, i)
    const { destaques, semana } = doDia(d)
    const mes = MESES[d.getMonth()].toLowerCase()
    const dia = DIAS[d.getDay()]
    const perto = ['Hoje', 'Amanhã'][i]
    const quando = {
      d,
      curto: perto || `${DIAS_CURTOS[d.getDay()]}, ${d.getDate()} ${mes.slice(0, 3)}`,
      extenso: perto ? `${perto}, ${dia.toLowerCase()}` : `${dia}, ${d.getDate()} de ${mes}`,
    }
    destaques
      .filter((o) => !o.emDias || o.comeca || i === 0)
      .forEach((o) => lista.push({ ...quando, titulo: o.titulo, detalhe: o.detalhe || '' }))
    semana
      .filter((e) => {
        const [h, m] = e.hora.split(':')
        return i > 0 || e.fim || h * 60 + Number(m) > minutos
      })
      .forEach((e) => lista.push({ ...quando, titulo: e.titulo, detalhe: horario(e) }))
  }
  return lista.slice(0, 4)
}

/* Tudo o que acontece em um dia: destaques (datas especiais e eventos de vários dias) e encontros da semana */
export function doDia(d) {
  const k = chave(d)
  const especiaisDoDia = especiais.filter((o) => o.data === k)
  return {
    k,
    destaques: [
      ...especiaisDoDia.map((o) => ({
        titulo: o.titulo,
        curto: o.curto || o.titulo,
        detalhe: o.noCalendario || (o.hora && horaCurta(o.hora)),
      })),
      ...periodos
        .filter((o) => k >= o.de && k <= o.ate)
        .map((o) => ({ titulo: o.titulo, curto: o.curto, detalhe: o.local, inscricao: o.inscricao, emDias: true, comeca: k === o.de })),
    ],
    semana: especiaisDoDia.length ? [] : encontros.filter((e) => e.dia === d.getDay() && aconteceEm(e, k)),
  }
}

/* Tempo litúrgico do mês e as faixas de cada tempo dentro do mês */
export function liturgiaDoMes(dias, agora, distancia) {
  const referencia = distancia === 0 ? soDia(agora) : new Date(dias[0].getFullYear(), dias[0].getMonth(), 15)
  const faixas = []
  dias.forEach((d) => {
    const tempo = tempoLiturgico(d)
    const ultima = faixas[faixas.length - 1]
    if (ultima && ultima.tempo === tempo) ultima.ate = d.getDate()
    else faixas.push({ tempo, de: d.getDate(), ate: d.getDate() })
  })
  /* em outros meses vale o tempo que ocupa mais dias, com vantagem para os que não são o Tempo Comum */
  const peso = (f) => (f.ate - f.de + 1) * (f.tempo === 'comum' ? 1 : 1.5)
  const tempo = distancia === 0 ? tempoLiturgico(referencia) : [...faixas].sort((a, b) => peso(b) - peso(a))[0].tempo
  return { tempo, faixas }
}
