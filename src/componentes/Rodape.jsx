import desenhaMaos, { DURACAO } from '../animacoes/maos'
import { CNPJ, ENDERECO, LEMA, RAZAO_SOCIAL } from '../dados/igreja'
import Palco from './Palco'
import Pausar from './Pausar'

export default function Rodape() {
  return (
    <div className="base">
      <section id="fim">
        <Palco
          id="maos"
          duracao={DURACAO}
          desenha={desenhaMaos}
          rotulo={`duas mãos se encontram e se transformam na logo da Igreja de Cristo Cidade Verde, com o lema ${LEMA}.`}
        />
      </section>
      <footer>
        <div className="w">
          <b className="razao">{RAZAO_SOCIAL}</b>
          {ENDERECO} <span className="junto">CNPJ {CNPJ}</span>
        </div>
        <Pausar />
      </footer>
    </div>
  )
}
