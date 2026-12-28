import { cancelados, encontros, recesso } from '../dados/agenda'
import { CEP, CNPJ, ENDERECO, ESQUINA, links, RAZAO_SOCIAL, TELEFONE } from '../dados/igreja'
import { imagem } from '../lib/caminhos'
import { emRecesso } from '../lib/semana'
import { agoraEmFortaleza, chave, diaBarraMes, DIAS, horaCurta, MEIA_NOITE } from '../lib/tempo'

const externo = { target: '_blank', rel: 'noopener' }
const inicio = import.meta.env.BASE_URL
const horario = (e) => (e.fim ? `5h à ${MEIA_NOITE}` : horaCurta(e.hora))
const dias = DIAS.map((nome, dia) => ({ nome, lista: encontros.filter((e) => e.dia === dia) })).filter((d) => d.lista.length)

/* A página é gerada no build: os avisos levam a data por extenso para não enganar se ela ficar no ar por mais tempo */
const agora = agoraEmFortaleza()
const comAno = (data) => `${diaBarraMes(data)}/${data.slice(0, 4)}`
const ebdParada = emRecesso('ebd', agora)
const pausa = `em recesso${recesso.ate ? ` até ${comAno(recesso.ate)}` : ''}`

/* O que vem depois do horário: recesso, dias cancelados ou o revezamento */
function situacaoDe(e) {
  if (emRecesso(e.arte, agora)) return <em>, {pausa}</em>
  const fora = cancelados.filter((c) => c.arte === e.arte && c.data >= chave(agora)).map((c) => comAno(c.data))
  return (
    <>
      {e.cadaDias === 14 && `, a cada 15 dias, a partir de ${comAno(e.desde)}`}
      {fora.length > 0 && <em>, não haverá em {fora.join(' e ')}</em>}
    </>
  )
}

/* Página /visite: o que quem vem pela primeira vez precisa saber. Os horários vêm de dados/agenda.js */
export default function Visite() {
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
        <div className="w chamada">
          <h1>
            Venha nos visitar <span className="mao">em Nova Parnamirim</span>
          </h1>
          <p>Vai ser uma alegria receber você na Igreja de Cristo Cidade Verde. Venha como está. Há um lugar para você à mesa.</p>
          <div className="acoes">
            <a className="btn sol" href="#como-chegar">
              Como chegar
            </a>
            <a className="btn" href={links.whatsapp} {...externo}>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>

      <main>
        <section className="domingo">
          <div className="w">
            <h2>
              Comece por <span className="mao">um domingo</span>
            </h2>
            <div className="dupla">
              <div>
                <strong className="hora">18h30</strong>
                <h3>Culto de domingo</h3>
                <p>
                  Um tempo de louvor e de mensagem da Bíblia, com duração média de 2 horas. É um bom primeiro encontro para conhecer a
                  igreja.
                </p>
                <p>
                  Quer ver antes como é? O culto também é{' '}
                  <a href={links.aoVivo} {...externo}>
                    transmitido ao vivo no YouTube
                  </a>
                  .
                </p>
              </div>
              <div>
                <strong className="hora">9h30</strong>
                <h3>Escola Bíblica Dominical</h3>
                <p>Uma manhã para abrir a Bíblia em grupo, perguntar e aprender com calma. As crianças têm uma aula só para elas.</p>
                {ebdParada && (
                  <p className="aviso">
                    A Escola Bíblica está {pausa}. Acompanhe os avisos no{' '}
                    <a href={links.instagram} {...externo}>
                      nosso Instagram
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="criancas">
          <div className="w">
            <h2>
              Traga <span className="mao">as crianças</span>
            </h2>
            <div>
              <p>
                <b>No culto de domingo à noite,</b> elas têm espaço e atividades próprias durante o momento da Palavra, enquanto você
                acompanha a mensagem.
              </p>
              <p>
                <b>No domingo de manhã,</b> a Escola Bíblica Dominical tem uma aula dedicada a elas{ebdParada && ` (${pausa})`}.
              </p>
            </div>
          </div>
        </section>

        <section className="durante">
          <div className="w">
            <h2>
              Horários <span className="mao">da semana</span>
            </h2>
            <dl>
              {dias.map((d) => (
                <div key={d.nome}>
                  <dt>{d.nome}</dt>
                  {d.lista.map((e) => (
                    <dd key={e.titulo}>
                      <b>{e.titulo}</b>
                      <span className="quando">
                        {horario(e)}
                        {situacaoDe(e)}
                      </span>
                      <span>{e.texto}</span>
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <p className="nota">
              Em datas especiais a programação pode mudar. Confira a <a href={`${inicio}#agenda`}>agenda do mês</a> antes de vir.
            </p>
          </div>
        </section>

        <section className="chegar" id="como-chegar">
          <div className="w">
            <h2>
              Como <span className="mao">chegar</span>
            </h2>
            <div className="dupla">
              <div>
                <address>
                  {ENDERECO}
                  <br />
                  CEP {CEP}
                </address>
                <p>{ESQUINA}.</p>
                <a className="btn" href={links.perfilGoogle} {...externo}>
                  Abrir no Google Maps
                </a>
              </div>
              <div>
                <h3>Ficou com alguma dúvida?</h3>
                <p>
                  Fale com a gente pelo WhatsApp ou por telefone:{' '}
                  <a className="tel" href="tel:+5584991701727">
                    {TELEFONE}
                  </a>
                  .
                </p>
                <a className="btn" href={links.whatsapp} {...externo}>
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
            <p className="nota">
              Antes de vir, conheça também a <a href={`${inicio}#quem`}>nossa história</a> e <a href={`${inicio}#cremos`}>no que cremos</a>.
            </p>
          </div>
        </section>
      </main>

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
