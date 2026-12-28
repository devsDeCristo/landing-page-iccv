import { renderToString } from 'react-dom/server'
import App from './App'
import { pontos } from './dados/confissao'
import { especiais } from './dados/agenda'
import { CEP, links, NOME, TELEFONE } from './dados/igreja'
import { agoraEmFortaleza, chave } from './lib/tempo'
import NoQueCremos from './paginas/NoQueCremos'
import Visite from './paginas/Visite'

/* Usado só no build (scripts/gera-html.mjs): o texto da página e os dados que Google e IAs leem */
const SITE = 'https://iccidadeverde.com/'

const address = {
  '@type': 'PostalAddress',
  streetAddress: 'Rua Pitangueira, 70',
  addressLocality: 'Parnamirim',
  addressRegion: 'RN',
  postalCode: CEP,
  addressCountry: 'BR',
}

const fim = (e) => new Date(Date.parse(`${e.data}T${e.hora}:00Z`) + (e.duracao || 180) * 6e4).toISOString().slice(0, 19)

const evento = (e) => ({
  '@type': 'Event',
  name: e.titulo,
  description: e.texto,
  startDate: `${e.data}T${e.hora}:00-03:00`,
  endDate: `${fim(e)}-03:00`,
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  eventStatus: 'https://schema.org/EventScheduled',
  ...(e.arte && { image: `${SITE}imagens/${e.arte}.webp` }),
  location: { '@type': 'Place', name: NOME, address },
  organizer: { '@id': `${SITE}#igreja` },
})

const igreja = {
  '@type': ['Church', 'Organization'],
  '@id': `${SITE}#igreja`,
  name: NOME,
  alternateName: ['ICCV', 'Igreja de Cristo em Cidade Verde', 'Igreja de Cristo no Brasil - Cidade Verde'],
  url: SITE,
  logo: `${SITE}favicon.png`,
  image: `${SITE}imagens/compartilhar.jpg`,
  address,
  hasMap: links.perfilGoogle,
  sameAs: [links.instagram, links.youtube],
  parentOrganization: { '@type': 'Organization', name: 'Igreja de Cristo no Brasil', url: links.igrejaNoBrasil },
}

const dadosDoInicio = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    igreja,
    { '@type': 'WebSite', '@id': `${SITE}#site`, name: NOME, url: SITE, inLanguage: 'pt-BR', publisher: { '@id': `${SITE}#igreja` } },
    ...especiais.filter((e) => e.hora && e.data >= chave(agoraEmFortaleza())).map(evento),
  ],
})

/* Dados de uma página própria: a igreja, com telefone, e a página em si */
const dadosDaPagina = (nome, name) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { ...igreja, telephone: `+55 ${TELEFONE}` },
    {
      '@type': 'WebPage',
      '@id': `${SITE}${nome}`,
      url: `${SITE}${nome}`,
      name,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${SITE}#site` },
      about: { '@id': `${SITE}#igreja` },
    },
  ],
})

/* confere: textos que não podem faltar no HTML. semJs: página sem interação, que vai ao ar sem JavaScript */
export const paginas = () => [
  {
    arquivo: 'index.html',
    html: renderToString(<App />),
    dados: dadosDoInicio(),
    confere: ['Rua Pitangueira, 70', 'Escola Bíblica Dominical', 'Conexão', 'Pastor Kleber'],
  },
  {
    arquivo: 'visite.html',
    html: renderToString(<Visite />),
    dados: dadosDaPagina('visite', `Visite a ${NOME}`),
    confere: ['Rua Pitangueira, 70', 'Escola Bíblica Dominical', 'crianças', TELEFONE],
    semJs: true,
  },
  {
    arquivo: 'no-que-cremos.html',
    html: renderToString(<NoQueCremos />),
    dados: dadosDaPagina('no-que-cremos', `No que cremos: ${NOME}`),
    confere: pontos.flatMap((p) => [p.titulo, ...p.paragrafos]),
    semJs: true,
  },
]
