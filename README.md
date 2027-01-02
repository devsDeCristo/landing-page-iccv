# Site da Igreja de Cristo Cidade Verde

Site oficial da ICCV, feito em [React](https://react.dev) com [Vite](https://vite.dev). É uma página só, sem servidor: o resultado da compilação são arquivos estáticos que podem ser hospedados em qualquer lugar.

## Rodar no computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

| Comando           | O que faz                                          |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | abre o site em modo de desenvolvimento             |
| `npm run build`   | gera a versão final, já com o texto no HTML        |
| `npm run preview` | mostra a versão final no computador                |
| `npm run lint`    | procura erros no código                            |
| `npm run formata` | organiza a formatação dos arquivos                 |
| `npm run pix`     | troca o Pix da página de doações e refaz o QR Code |

## Onde mudar o conteúdo

Quase tudo o que muda no dia a dia fica em `src/dados`:

| Arquivo        | Conteúdo                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------- |
| `agenda.js`    | encontros da semana, revezamento, recesso, cancelamentos, datas especiais e eventos de vários dias |
| `eventos.js`   | artes do varal "Ao longo do ano"                                                                   |
| `palavra.js`   | mensagens do YouTube, artigos e reflexões                                                          |
| `confissao.js` | textos dos 14 pontos da Confissão de Fé                                                            |
| `igreja.js`    | nome, razão social, CNPJ, endereço e links                                                         |
| `doacao.js`    | Pix e QR Code                                                                                      |

O quadro do início, a lista da semana, o calendário e os convites leem o mesmo `agenda.js`, então basta mudar lá uma vez. Os horários são sempre os de Fortaleza.

A história da igreja está em `src/componentes/QuemSomos.jsx`, e os projetos, em `src/componentes/Projetos.jsx`. As páginas próprias ficam em `src/paginas`: `/visite` lê os horários do mesmo `agenda.js`, e `/no-que-cremos`, os pontos de `confissao.js`. As imagens ficam em `public/imagens`, e a fonte do "Bem-vindo", em `public/fontes`.

### Exemplo: uma data especial

Em `src/dados/agenda.js`, dentro de `especiais`:

```js
{
  data: '2027-03-28',
  hora: '18:30',
  duracao: 120,
  titulo: 'Culto de Páscoa',
  arte: 'pascoa', // public/imagens/pascoa.webp, a imagem do evento
  arteEmPe: 'pascoa-alta', // opcional: arte vertical, para entrar também na lista e no leque da semana
  texto: 'Culto de Páscoa na Igreja de Cristo Cidade Verde.',
}
```

Naquele dia ela entra no lugar dos encontros da semana, no quadro do início e no calendário.

### Recesso e cancelamentos

Também em `src/dados/agenda.js`. `recesso` tira do quadro do início e do calendário os encontros listados em `artes`; quando a data de volta estiver certa, preencha `ate` com o último dia do recesso e eles voltam sozinhos no dia seguinte. `cancelados` serve para um encontro que não acontece em um dia só. A Sala de Oração, o Teleios e o Ezer continuam na lista da semana, com o aviso.

### Trocar o Pix

```bash
npm run pix -- "código copia e cola do banco" "Nome de quem recebe"
```

O comando confere se o código está completo e refaz o QR Code. Antes de colocar no ar, confira a página com o aplicativo do banco.

## Como o código está organizado

```
src/
  dados/        conteúdo do site
  componentes/  uma peça para cada parte da página
  animacoes/    desenhos em canvas (nascimento da ICCV, globo, mãos, Sala de Oração)
  lib/          regras: semana, calendário litúrgico, convites, PDF, endereços da página
  hooks/        entrada dos blocos e relógio das animações
  estilos/      CSS em ordem: os arquivos de número maior refinam os anteriores
```

- **Endereços internos:** `#doar` abre as doações e `#ler-...` abre as leituras. O voltar do navegador fecha cada uma.
- **Calendário:** a estrela marca as datas da igreja, calculadas a partir da Páscoa (`src/lib/liturgia.js`).
- **Tinta e volume:** a textura granulada dos desenhos é feita no navegador (`src/lib/tinta.js`).
- **Google e IAs:** o build grava o texto da página e os dados estruturados no `index.html` (`scripts/gera-html.mjs` e `src/servidor.jsx`). O que depende do dia de hoje fica de fora desse HTML, porque envelheceria; use `import.meta.env.SSR` para isso.
- **Menos movimento:** quem pede menos animação no aparelho vê os quadros finais, sem movimento. O botão de pausa, no início e no rodapé, faz o mesmo para qualquer pessoa (`src/lib/movimento.js`).

## Colocar no ar

O site fica em `iccidadeverde.com`. Cada push na `main` gera a imagem Docker, publica no GitHub Container Registry e atualiza o serviço `landing-page-iccv_web` no Docker Swarm (`.github/workflows/build-push.yml`). O serviço precisa ter sido criado antes no servidor, e o repositório precisa dos secrets `DEPLOY_HOST` e `DEPLOY_SSH_KEY` (a chave só atualiza este serviço). Sem `DEPLOY_HOST`, só a imagem é publicada.

Para testar a imagem no computador, em `http://localhost:8080`:

```bash
docker build -t landing-page-iccv .
docker run --rm -p 8080:80 landing-page-iccv
```

Sem Docker, use `npm run build` e hospede a pasta `dist` (Vercel, Netlify, Cloudflare Pages ou outro).

Quando o site não fica na raiz do domínio, como no GitHub Pages, informe o caminho:

```bash
BASE=/landing-page-iccv/ npm run build
```
