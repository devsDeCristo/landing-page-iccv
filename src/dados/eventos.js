import { periodos } from './agenda'

const retiro = periodos[0]
const NO_SISTEMA = 'Data no ICCV Eventos'

/* Artes do varal "Ao longo do ano". Todas aparecem deitadas, em 4 por 3.
   giro: inclinação do cartaz. fita: cor da fita adesiva. legenda e detalhe: linhas pequenas embaixo do nome.
   Com "periodo", o cartaz ganha contagem regressiva e botão de inscrição, e some do varal no dia seguinte ao fim. */
export const artes = [
  {
    arte: 'herdeiros27.webp',
    alt: 'Arte do Retiro Espiritual Herdeiros da Cruz 2027, A Supremacia do Filho',
    largura: 1024,
    altura: 622,
    giro: 1.6,
    fita: '#ffc53d',
    titulo: 'Herdeiros da Cruz 2027',
    legenda: 'Retiro espiritual: A Supremacia do Filho (Cl 1.15-20)',
    quando: '5 a 9 de fevereiro, Chácara Moriá',
    periodo: retiro,
  },
  {
    arte: 'alicerce.webp',
    alt: 'Arte da Conferência Alicerce, Mateus 7:24-27',
    largura: 1024,
    altura: 768,
    giro: -2,
    fita: '#7fd3a8',
    titulo: 'Conferência Alicerce',
    legenda: 'Edificados sobre Cristo',
    detalhe: NO_SISTEMA,
  },
  {
    arte: 'cursilho-m.webp',
    alt: 'Arte do Cursilho Masculino da Cristandade',
    largura: 1024,
    altura: 768,
    giro: 1.8,
    fita: '#ffb163',
    titulo: 'Cursilho Masculino da Cristandade',
    legenda: NO_SISTEMA,
  },
  {
    arte: 'cursilho-f.webp',
    alt: 'Arte do Cursilho Feminino da Cristandade',
    largura: 1024,
    altura: 768,
    giro: -2.6,
    fita: '#f1f4e0',
    titulo: 'Cursilho Feminino da Cristandade',
    legenda: NO_SISTEMA,
  },
  {
    arte: 'ceia.webp',
    alt: 'Arte do Culto de Santa Ceia',
    largura: 1024,
    altura: 768,
    giro: 1.4,
    fita: '#7fd3a8',
    titulo: 'Santa Ceia',
    legenda: NO_SISTEMA,
  },
  {
    arte: 'primicias.webp',
    alt: 'Arte da série Primícias 2026',
    largura: 1200,
    altura: 900,
    giro: -1.6,
    fita: '#f1f4e0',
    titulo: 'Primícias 2026',
    legenda: 'Tempo, recursos e comunidade',
  },
  {
    arte: 'forca.webp',
    alt: 'Arte A força que ninguém viu',
    largura: 800,
    altura: 600,
    giro: 2.6,
    fita: '#ffb163',
    titulo: 'Mês das Mulheres',
    legenda: 'A força que ninguém viu',
  },
  {
    arte: 'presenca.webp',
    alt: 'Arte A presença relacional de Deus, do Conexão',
    largura: 800,
    altura: 600,
    giro: -2,
    fita: '#7fd3a8',
    titulo: 'Conexão 2026',
    legenda: 'A presença relacional de Deus',
  },
]
