/* Datas e horas, sempre no horário de Fortaleza */
export const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado']
export const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
export const MESES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
]
export const DIA_EM_MS = 864e5

/* "meia-noite" sem quebra de linha no hífen */
export const MEIA_NOITE = 'meia\u2060-\u2060noite'

export const agoraEmFortaleza = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Fortaleza' }))

export const doisDigitos = (n) => String(n).padStart(2, '0')
/* 2027-02-11 */
export const chave = (d) => `${d.getFullYear()}-${doisDigitos(d.getMonth() + 1)}-${doisDigitos(d.getDate())}`
export const soDia = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const somaDias = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
export const somaMinutos = (d, n) => new Date(d.getTime() + n * 6e4)
/* 09:30 vira 9h30, 19:00 vira 19h */
export const horaCurta = (h) => h.replace(/^0/, '').replace(':00', 'h').replace(':', 'h')
/* 2026-12-31 vira 31/12 */
export const diaBarraMes = (data) => `${data.slice(8)}/${data.slice(5, 7)}`

/* Minutos desde domingo, 0h */
export const minutoDaSemana = (d) => d.getDay() * 1440 + d.getHours() * 60 + d.getMinutes()
export const inicioNaSemana = (e) => {
  const [h, m] = e.hora.split(':')
  return e.dia * 1440 + h * 60 + Number(m)
}
