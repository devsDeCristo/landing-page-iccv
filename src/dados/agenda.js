/* ===== PROGRAMAÇÃO: edite aqui =====
   O quadro do início, a lista da semana e o calendário leem estes três blocos. */

/* Encontros da semana.
   dia: 0 domingo a 6 sábado. hora e fim: horário de Fortaleza. duracao: minutos no convite do calendário.
   arte: arquivo .webp em public/imagens. cor: [barrinha, texto] no calendário. aoVivo: transmitido no YouTube.
   Para encontros que se revezam: desde = primeira data, cadaDias = intervalo em dias. */
export const encontros = [
  {
    dia: 0,
    hora: '09:30',
    titulo: 'Escola Bíblica Dominical',
    arte: 'ebd',
    cor: ['#8ee0b4', '#0b7a5c'],
    texto: 'Domingo tem EBD. Uma manhã para abrir a Bíblia em grupo, perguntar e aprender com calma.',
  },
  {
    dia: 0,
    hora: '18:30',
    aoVivo: true,
    titulo: 'Louvor e Adoração',
    arte: 'louvor',
    cor: ['#ffb163', '#b9550f'],
    texto: 'O culto de domingo à noite, com louvor e mensagem. Também é transmitido ao vivo no nosso canal do YouTube.',
  },
  {
    dia: 2,
    hora: '19:30',
    titulo: 'Culto de Oração',
    arte: 'oracao',
    cor: ['#ffd45e', '#8a6100'],
    texto: 'Uma noite separada para orar juntos, agradecer e interceder uns pelos outros.',
  },
  {
    dia: 3,
    hora: '05:00',
    fim: '00:00',
    duracao: 1140,
    titulo: 'Sala de Oração',
    arte: 'sala',
    cor: ['#f7f3df', '#4b6b2f'],
    texto:
      'Do alvorecer ao crepúsculo: a sala fica aberta das 5 da manhã à meia-noite. Venha na hora que puder e fique o tempo que quiser.',
  },
  {
    dia: 3,
    hora: '15:30',
    titulo: 'Círculo de Oração',
    arte: 'circulo',
    cor: ['#ff9d8a', '#a93a2a'],
    texto: 'Uma tarde no meio da semana para parar, orar e se fortalecer em comunhão.',
  },
  {
    dia: 4,
    hora: '19:30',
    titulo: 'Teleios',
    arte: 'teleios',
    cor: ['#8fd8e8', '#0d6f86'],
    desde: '2027-02-11',
    cadaDias: 14,
    texto: 'O discipulado de homens da igreja. Acontece quinta sim, quinta não, revezando com o Ezer.',
  },
  {
    dia: 4,
    hora: '19:30',
    titulo: 'Ezer',
    arte: 'ezer',
    cor: ['#ff9ccb', '#9c2460'],
    desde: '2027-02-18',
    cadaDias: 14,
    texto: 'O discipulado de mulheres da igreja. Acontece quinta sim, quinta não, revezando com o Teleios.',
  },
  {
    dia: 5,
    hora: '19:30',
    titulo: 'Conexão',
    arte: 'conexao',
    cor: ['#c9b2ff', '#5b3fa8'],
    texto: 'O CNX é o encontro semanal de todos os jovens da igreja, conectados com Deus e uns com os outros.',
  },
]

/* Datas especiais: naquele dia substituem os encontros da semana.
   Sem hora definida, deixe hora de fora: o site mostra "Horário a confirmar".
   aviso: frase usada na lista da semana, que mostra a data nos sete dias anteriores.
   noCalendario: horário por extenso no calendário, quando precisar de mais do que a hora. */
export const especiais = [
  {
    data: '2026-12-31',
    hora: '22:00',
    duracao: 120,
    titulo: 'Culto da Virada',
    arte: 'virada-alta',
    texto: 'Culto da Virada na Igreja de Cristo Cidade Verde, das 22h à meia-noite.',
    aviso: 'Nesta quinta, 31 de dezembro, das 22h à meia-noite.',
    noCalendario: '22h à meia-noite',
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
