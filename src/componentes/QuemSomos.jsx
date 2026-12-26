import { useEffect, useRef, useState } from 'react'
import desenhaNasce, { DURACAO } from '../animacoes/nasce'
import { links } from '../dados/igreja'
import { calmo } from '../lib/ambiente'
import Palco from './Palco'
import Vinha from './Vinha'

/* O ano caminha até o fim quando aparece na tela */
function Contagem({ de, ate }) {
  const [ano, setAno] = useState(ate)
  const marco = useRef(null)
  useEffect(() => {
    if (calmo) return undefined
    let quadro = 0
    const olho = new IntersectionObserver(
      ([v]) => {
        if (!v.isIntersecting) return
        olho.disconnect()
        const inicio = performance.now()
        const passo = (t) => {
          const k = Math.max(0, Math.min(1, (t - inicio) / 1900))
          setAno(Math.round(de + (ate - de) * (1 - (1 - k) ** 3)))
          if (k < 1) quadro = requestAnimationFrame(passo)
        }
        quadro = requestAnimationFrame(passo)
      },
      { threshold: 0.7 },
    )
    olho.observe(marco.current)
    return () => {
      olho.disconnect()
      cancelAnimationFrame(quadro)
    }
  }, [de, ate])
  return (
    <div className="ano" data-de={de} ref={marco}>
      {ano}
    </div>
  )
}

/* História da igreja em linha do tempo, com a trepadeira que cresce ao lado */
export default function QuemSomos() {
  return (
    <section id="quem">
      <div className="w">
        <Vinha />
        <div className="txt">
          <div className="passo sobe vidro claro">
            <h2>
              Uma história <span className="mao">de graça</span>
            </h2>
            <p>
              A Igreja de Cristo Cidade Verde faz parte de uma família de fé que nasceu no Nordeste, no começo da década de 1930. Foi este
              caminho que nos trouxe até aqui.
            </p>
          </div>
          <div className="passo sobe vidro claro" id="ano-1932">
            <div className="ano">1932</div>
            <h3>Uma pergunta sobre a graça</h3>
            <p>
              Pastores, presbíteros e evangelistas da Assembleia de Deus no Nordeste levantaram uma questão que toca o centro do evangelho:
              a salvação é somente pela graça, por meio da fé, e quem pertence a Cristo está seguro nele para sempre? Eles escreveram
              cartas, oraram, estudaram as Escrituras e pediram um concílio para conversar sobre o assunto.
            </p>
          </div>
          <div className="passo sobe vidro claro">
            <div className="mao data">13 de dezembro de 1932</div>
            <h3>A igreja nasce em Mossoró</h3>
            <p>
              O concílio não aconteceu. De forma voluntária e pacífica, aqueles líderes devolveram as suas credenciais e, na cidade de
              Mossoró, no Rio Grande do Norte, organizaram a Igreja de Cristo no Brasil. Hoje as duas denominações cooperam e se respeitam.
            </p>
            <details className="nomes">
              <summary>Quem estava lá</summary>
              <p>
                <b>Pastores:</b> Eustáquio Lopes da Silva, João Vicente de Queiroz e Gumercindo Medeiros.
                <br />
                <b>Presbíteros:</b> Cândido Barreto e Tomaz Benvindo.
                <br />
                <b>Evangelistas:</b> Domingos Barreto, Francisco Alves e João Morais.
              </p>
            </details>
          </div>
          <div className="passo sobe vidro claro">
            <div className="mao data">os primeiros anos</div>
            <h3>Sertão adentro</h3>
            <p>
              Enquanto muitas igrejas procuravam os grandes centros, a Igreja de Cristo começou pelo interior, com poucos recursos e muita
              disposição para anunciar o evangelho. Com o tempo, chegou a todas as regiões do país.
            </p>
          </div>
          <div className="passo sobe vidro claro" id="mirassol">
            <div className="mao data">feito por jovens</div>
            <h3>Projeto Mirassol</h3>
            <p>
              Antes da igreja, havia jovens que se reuniam. Foi no Projeto Mirassol que eles fundaram um pequeno grupo. Essa origem diz
              muito sobre nós: somos uma igreja missionária desde a fundação, que acredita no chamado dos seus jovens.
            </p>
          </div>
          <div className="passo sobe vidro claro" id="ano-2002">
            <div className="marco">
              <Contagem de={1932} ate={2002} />
              <Palco
                id="nasce"
                duracao={DURACAO}
                desenha={desenhaNasce}
                rotulo="uma casa se transforma na sigla ICCV, Igreja de Cristo em Cidade Verde."
              />
            </div>
            <h3>Uma casa em Mirassol</h3>
            <p>
              Em Natal, no bairro de Mirassol, um pequeno grupo começou a se reunir na casa da Família Irmão Maurício e Irmã Nedi. Foi ali
              que tudo começou. Daquele grupo nasceria, mais tarde, a <b>ICCV</b>, a Igreja de Cristo em Cidade Verde.
            </p>
          </div>
          <div className="passo sobe vidro claro">
            <div className="mao data">hoje</div>
            <h2 className="lema">
              Aprender servindo,
              <br />
              ir amando
            </h2>
            <p>
              Em Nova Parnamirim, somos uma igreja de Bíblia e braços abertos para cuidar. O que recebemos de Deus não fica entre paredes:
              vai conosco para casa, para o trabalho e para as ruas de Cidade Verde.
            </p>
            <p className="past">
              Hoje somos pastoreados pelo <b>Pastor Kleber Júnior</b>.
            </p>
            <p className="mao fecho">Servimos amando, aprendemos indo.</p>
            <a className="btn" style={{ marginTop: 26, color: 'var(--esm)' }} href="#cremos">
              Ver em que estamos firmados
            </a>
          </div>
          <p className="fonte vidro claro">
            História com informações da{' '}
            <a href={links.igrejaNoBrasil} target="_blank" rel="noopener">
              Igreja de Cristo no Brasil
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
