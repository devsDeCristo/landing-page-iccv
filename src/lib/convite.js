import { LOCAL_COMPLETO, NOME } from '../dados/igreja'
import { doisDigitos, somaDias, somaMinutos } from './tempo'

/* Convites para o Google Agenda e para o Calendário da Apple */
const diaJunto = (d) => d.getFullYear() + doisDigitos(d.getMonth() + 1) + doisDigitos(d.getDate())
const momento = (d) => `${diaJunto(d)}T${doisDigitos(d.getHours())}${doisDigitos(d.getMinutes())}00`
const regra = (encontro) => `RRULE:FREQ=WEEKLY${encontro.cadaDias === 14 ? ';INTERVAL=2' : ''}`
const fimDe = (encontro, inicio) => somaMinutos(inicio, encontro.duracao || 90)

const google = (campos) =>
  `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: 'TEMPLATE', ctz: 'America/Fortaleza', location: LOCAL_COMPLETO, ...campos })}`

export const linkGoogle = (encontro, inicio, repete) =>
  google({
    text: `${encontro.titulo}, ${NOME}`,
    dates: `${momento(inicio)}/${momento(fimDe(encontro, inicio))}`,
    details: encontro.texto,
    ...(repete ? { recur: regra(encontro) } : {}),
  })

export const linkGoogleSala = (quarta) =>
  google({
    text: `Sala de Oração, ${NOME}`,
    dates: `${diaJunto(quarta)}T050000/${diaJunto(somaDias(quarta, 1))}T000000`,
    details: 'Do alvorecer ao crepúsculo. Venha na hora que puder.',
    recur: 'RRULE:FREQ=WEEKLY;BYDAY=WE',
  })

/* Fortaleza fica três horas atrás do horário universal o ano todo */
const universal = (d) =>
  `${new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), d.getHours() + 3, d.getMinutes())).toISOString().slice(0, 16).replace(/[-:]/g, '')}00Z`
const escapa = (t) => t.replace(/([,;\\])/g, '\\$1')

/* O padrão .ics pede linhas de até 75 bytes */
function dobra(linha) {
  const bytes = new TextEncoder()
  let saida = ''
  let n = 0
  for (const letra of linha) {
    const b = bytes.encode(letra).length
    if (n + b > 73) {
      saida += '\r\n '
      n = 1
    }
    saida += letra
    n += b
  }
  return saida
}

export function arquivoIcs(encontro, inicio, repete) {
  const linhas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Igreja de Cristo Cidade Verde//Site//PT',
    'BEGIN:VEVENT',
    `UID:${encontro.arte}-${repete ? 'semanal' : momento(inicio)}@iccidadeverde`,
    `DTSTAMP:${new Date().toISOString().slice(0, 19).replace(/[-:]/g, '')}Z`,
    `DTSTART:${universal(inicio)}`,
    `DTEND:${universal(fimDe(encontro, inicio))}`,
    ...(repete ? [regra(encontro)] : []),
    `SUMMARY:${escapa(`${encontro.titulo}, ${NOME}`)}`,
    `LOCATION:${escapa(LOCAL_COMPLETO)}`,
    `DESCRIPTION:${escapa(encontro.texto)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `${linhas.map(dobra).join('\r\n')}\r\n`
}
