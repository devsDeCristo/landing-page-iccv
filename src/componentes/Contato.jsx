import { useState } from 'react'
import { CEP, EMAIL, ENDERECO, ESQUINA, links } from '../dados/igreja'
import { copia } from '../lib/ambiente'
import Jardim from './Jardim'

const visite = `${import.meta.env.BASE_URL}visite`
const contatos = [
  ['Primeira vez?', 'Veja como é nos visitar', visite],
  ['Fale com a gente', 'Mensagem no Instagram', links.mensagem],
  ['E-mail', EMAIL, `mailto:${EMAIL}`],
  ['ICCV Eventos', 'Datas e inscrições', links.eventos],
  ['Instagram', '@iccidadeverde', links.instagram],
  ['YouTube', 'Cultos ao vivo', links.youtube],
]

export default function Contato() {
  const [aviso, setAviso] = useState('')
  const copiaEndereco = async () =>
    setAviso((await copia(`${ENDERECO}, CEP ${CEP}`)) ? 'Endereço copiado.' : 'Não foi possível copiar. Selecione o endereço acima.')
  return (
    <section id="contato">
      <div className="w">
        <h2 className="sobe rotulo">
          Vem <span className="mao">pra casa</span>
        </h2>
        <div className="vidro escuro painel onde-e">
          <address>
            <b>Rua Pitangueira, 70</b>
            Cidade Verde, Nova Parnamirim
            <br />
            Parnamirim/RN, CEP {CEP}
            <br />
            {ESQUINA}
          </address>
          <div className="acoes">
            <a className="btn sol" href={links.mapa} target="_blank" rel="noopener">
              Abrir no mapa
            </a>
            <button className="btn" onClick={copiaEndereco}>
              Copiar endereço
            </button>
          </div>
          <div id="aviso" role="status">
            {aviso}
          </div>
        </div>
        <ul className="vidro claro painel">
          {contatos.map(([nome, detalhe, endereco]) => (
            <li key={nome}>
              <a href={endereco} {...(endereco !== visite && { target: '_blank', rel: 'noopener' })}>
                {nome} <span>{detalhe}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="vidro claro painel obra">
          <div>
            <h3>Ajude a manter esta obra</h3>
            <p>Se Deus colocou no seu coração o desejo de contribuir, a sua oferta é bem-vinda.</p>
          </div>
          <a className="btn" href="#doar">
            Fazer uma doação
          </a>
        </div>
      </div>
      <Jardim />
    </section>
  )
}
