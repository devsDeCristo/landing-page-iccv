import { renderToString } from 'react-dom/server'
import App from './App'
import { especiais } from './dados/agenda'
import { CEP, links, NOME } from './dados/igreja'
import { agoraEmFortaleza, chave } from './lib/tempo'

/* Usado só no build (scripts/gera-html.mjs): o texto da página e os dados que Google e IAs leem */
const SITE = 'https://iccidadeverde.com/'

export const pagina = () => renderToString(<App />)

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

export const dados = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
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
    },
    { '@type': 'WebSite', '@id': `${SITE}#site`, name: NOME, url: SITE, inLanguage: 'pt-BR', publisher: { '@id': `${SITE}#igreja` } },
    ...especiais.filter((e) => e.hora && e.data >= chave(agoraEmFortaleza())).map(evento),
  ],
})
