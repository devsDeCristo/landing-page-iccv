import { useState } from 'react'
import { CEP, ENDERECO, ESQUINA, links } from '../dados/igreja'
import { copia } from '../lib/ambiente'
import Jardim, { inclinaJardim } from './Jardim'

export default function Contato() {
  const [aviso, setAviso] = useState('')
  const copiaEndereco = async () =>
    setAviso((await copia(`${ENDERECO}, CEP ${CEP}`)) ? 'Endereço copiado.' : 'Não foi possível copiar. Selecione o endereço acima.')
  return (
    <section id="contato" onPointerMove={inclinaJardim}>
      <div className="w">
        <h2 className="sobe vidro claro rotulo">
          Vem <span className="mao">pra casa</span>
        </h2>
        <div className="vidro claro painel">
          <address>
            Rua Pitangueira, 70, Cidade Verde
            <br />
            Nova Parnamirim, Parnamirim/RN
            <br />
            CEP 59152-020
            <br />
            {ESQUINA}
          </address>
          <div className="acoes">
            <a
              className="btn"
              style={{ background: 'var(--mata)', color: 'var(--creme)', borderColor: 'var(--mata)' }}
              href={links.mapa}
              target="_blank"
              rel="noopener"
            >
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
          <li>
            <a href={links.eventos} target="_blank" rel="noopener">
              ICCV Eventos <span>Datas e inscrições</span>
            </a>
          </li>
          <li>
            <a href={links.instagram} target="_blank" rel="noopener">
              Instagram <span>@iccidadeverde</span>
            </a>
          </li>
          <li>
            <a href={links.youtube} target="_blank" rel="noopener">
              YouTube <span>Cultos ao vivo</span>
            </a>
          </li>
        </ul>
        <div className="vidro claro painel obra">
          <div>
            <h3>
              Ajude a manter <span className="mao">esta obra</span>
            </h3>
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
