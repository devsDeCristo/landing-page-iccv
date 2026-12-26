import { encontros, especiais, periodos } from '../dados/agenda'
import { aconteceEm } from './semana'
import { estacaoDe, tempoLiturgico } from './liturgia'
import { chave, horaCurta, soDia } from './tempo'

/* Dias do mês que está a tantos meses de distância de hoje */
export function diasDoMes(agora, distancia) {
  const primeiro = new Date(agora.getFullYear(), agora.getMonth() + distancia, 1)
  const total = new Date(primeiro.getFullYear(), primeiro.getMonth() + 1, 0).getDate()
  return Array.from({ length: total }, (_, i) => new Date(primeiro.getFullYear(), primeiro.getMonth(), i + 1))
}

/* Tudo o que acontece em um dia: destaques (datas especiais e eventos de vários dias) e encontros da semana */
export function doDia(d) {
  const k = chave(d)
  const especiaisDoDia = especiais.filter((o) => o.data === k)
  return {
    k,
    destaques: [
      ...especiaisDoDia.map((o) => ({ titulo: o.titulo, curto: o.titulo, detalhe: o.noCalendario || (o.hora && horaCurta(o.hora)) })),
      ...periodos
        .filter((o) => k >= o.de && k <= o.ate)
        .map((o) => ({ titulo: o.titulo, curto: o.curto, detalhe: o.local, inscricao: o.inscricao })),
    ],
    semana: especiaisDoDia.length ? [] : encontros.filter((e) => e.dia === d.getDay() && aconteceEm(e, k)),
  }
}

/* Estação, tempo litúrgico que veste o calendário e as faixas de cada tempo dentro do mês */
export function roupaDoMes(dias, agora, distancia) {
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
  return { estacao: estacaoDe(referencia), tempo, faixas }
}
