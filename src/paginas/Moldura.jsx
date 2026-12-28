import { CNPJ, ENDERECO, RAZAO_SOCIAL } from '../dados/igreja'
import { imagem } from '../lib/caminhos'

export const inicio = import.meta.env.BASE_URL
export const externo = { target: '_blank', rel: 'noopener' }

/* Topo e rodapé das páginas próprias (/visite, /no-que-cremos). chamada: o que vai sobre a foto */
export default function Moldura({ chamada, children }) {
  return (
    <>
      <div className="abertura">
        <header className="w topo">
          <a className="marca" href={inicio}>
            <img src={imagem('logo-simbolo.png')} alt="" width="351" height="534" />
            Igreja de Cristo Cidade Verde
          </a>
          <a className="volta" href={inicio}>
            Página inicial
          </a>
        </header>
        <div className="w chamada">{chamada}</div>
      </div>
      <main>{children}</main>
      <footer>
        <div className="w">
          <b>{RAZAO_SOCIAL}</b>
          <br />
          {ENDERECO}. CNPJ {CNPJ}
        </div>
      </footer>
    </>
  )
}
