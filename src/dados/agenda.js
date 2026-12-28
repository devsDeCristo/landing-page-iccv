/* ===== PROGRAMAÇÃO: edite aqui =====
   O quadro do início, a lista da semana e o calendário leem estes blocos. */

/* Encontros da semana.
   dia: 0 domingo a 6 sábado. hora e fim: horário de Fortaleza. duracao: minutos no convite do calendário.
   arte: arquivo .webp em public/imagens. cor: a do encontro no calendário. aoVivo: transmitido no YouTube.
   Para encontros que se revezam: desde = primeira data, cadaDias = intervalo em dias. */
export const encontros = [
  {
    dia: 0,
    hora: '09:30',
    titulo: 'Escola Bíblica Dominical',
    arte: 'ebd',
    cor: '#0b7a5c',
    texto: 'Domingo tem EBD. Uma manhã para abrir a Bíblia em grupo, perguntar e aprender com calma.',
  },
  {
    dia: 0,
    hora: '18:30',
    aoVivo: true,
    titulo: 'Louvor e Adoração',
    arte: 'louvor',
    cor: '#b9550f',
    texto: 'O culto de domingo à noite, com louvor e mensagem. Também é transmitido ao vivo no nosso canal do YouTube.',
  },
  {
    dia: 2,
    hora: '19:30',
    titulo: 'Culto de Oração',
    arte: 'oracao',
    cor: '#8a6100',
    texto: 'Uma noite separada para orar juntos, agradecer e interceder uns pelos outros.',
  },
  {
    dia: 3,
    hora: '05:00',
    fim: '00:00',
    duracao: 1140,
    titulo: 'Sala de Oração',
    arte: 'sala',
    cor: '#5d6b10',
    texto:
      'Do alvorecer ao crepúsculo: a sala fica aberta das 5 da manhã à meia-noite. Venha na hora que puder e fique o tempo que quiser.',
  },
  {
    dia: 3,
    hora: '15:30',
    titulo: 'Círculo de Oração',
    arte: 'circulo',
    cor: '#a93a2a',
    texto: 'Uma tarde no meio da semana para parar, orar e se fortalecer em comunhão.',
  },
  {
    dia: 4,
    hora: '19:30',
    titulo: 'Teleios',
    arte: 'teleios',
    cor: '#0d6f86',
    desde: '2027-02-11',
    cadaDias: 14,
    texto: 'O projeto de homens da igreja. Acontece quinta sim, quinta não, revezando com o Ezer.',
  },
  {
    dia: 4,
    hora: '19:30',
    titulo: 'Ezer',
    arte: 'ezer',
    cor: '#9c2460',
    desde: '2027-02-18',
    cadaDias: 14,
    texto: 'O projeto de mulheres da igreja. Acontece quinta sim, quinta não, revezando com o Teleios.',
  },
  {
    dia: 5,
    hora: '19:30',
    titulo: 'Conexão',
    arte: 'conexao',
    cor: '#5b3fa8',
    texto: 'O CNX é o encontro semanal de todos os jovens da igreja, conectados com Deus e uns com os outros.',
  },
]

/* Datas especiais: naquele dia substituem os encontros da semana, no quadro do início e no calendário.
   Sem hora definida, deixe hora de fora: o site mostra "Horário a confirmar".
   curto: nome no quadradinho do calendário. noCalendario: horário por extenso, quando precisar de mais do que a hora.
   arte: imagem do evento, a que o Google mostra.
   arteEmPe: arte vertical, como as da semana. Com ela, a data também entra na lista e no leque nos sete dias anteriores.
   aviso: frase usada nessa lista, no lugar de texto. */
export const especiais = [
  {
    data: '2026-12-31',
    hora: '22:00',
    duracao: 120,
    titulo: 'Culto da Virada',
    curto: 'Virada',
    arte: 'virada',
    texto: 'Culto da Virada na Igreja de Cristo Cidade Verde, das 22h à meia-noite.',
    noCalendario: '22h à meia-noite',
  },
]

/* Recesso: a partir de "de", os encontros da lista (nome da arte) não acontecem. Sem data de volta, "ate" fica vazio.
   Quando souber, preencha o último dia do recesso, por exemplo ate: '2027-02-28', e no dia seguinte eles voltam sozinhos.
   Para um só voltar, tire o nome dele da lista. */
export const recesso = { de: '2026-12-27', ate: '', artes: ['ebd', 'sala', 'circulo', 'teleios', 'ezer', 'conexao'] }

/* Encontro que não acontece em um dia específico. texto: o que aparece ao tocar nele na lista da semana */
export const cancelados = [
  {
    data: '2026-12-29',
    arte: 'oracao',
    texto:
      'Nesta semana não haverá Culto de Oração. Nosso encontro será o Culto da Virada, na quinta, 31 de dezembro, das 22h à meia-noite.',
  },
]

/* Eventos de vários dias, destacados no calendário sem tirar os encontros da semana */
export const periodos = [
  {
    de: '2027-02-05',
    ate: '2027-02-09',
    titulo: 'Retiro Herdeiros da Cruz',
    curto: 'Retiro',
    local: 'Chácara Moriá',
    inscricao: 'https://eventos.iccidadeverde.com/eventos/76515093-1183-4bfe-8468-cff8561e5ae9',
  },
]
