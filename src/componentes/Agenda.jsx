import { useEffect, useMemo, useRef, useState } from 'react'
import { encontros } from '../dados/agenda'
import { links } from '../dados/igreja'
import { calmo } from '../lib/ambiente'
import { festas, TEMPOS } from '../lib/liturgia'
import { diasDaGrade, diasDoMes, doDia, horario, liturgiaDoMes, proximosEncontros } from '../lib/mes'
import { emRecesso } from '../lib/semana'
import { agoraEmFortaleza, chave, DIAS, DIAS_CURTOS, doisDigitos, MESES } from '../lib/tempo'

/* Num dia com mais de um encontro, a cor principal segue esta ordem */
const PRIORIDADE = ['louvor', 'sala', 'ebd', 'circulo', 'oracao', 'teleios', 'ezer', 'conexao']
const MESES_A_FRENTE = 11
const classes = (...c) => c.filter(Boolean).join(' ')

const Estrela = (props) => (
  <svg viewBox="-1 -1 2 2" {...props}>
    <use href="#e4" />
  </svg>
)

/* O próximo encontro em destaque e os três seguintes */
function Proximos({ agora }) {
  const [primeiro, ...outros] = proximosEncontros(agora)
  if (!primeiro) return null
  return (
    <>
      <div className="ja">
        <strong>{primeiro.d.getDate()}</strong>
        <span>{primeiro.extenso}</span>
        <h3>{primeiro.titulo}</h3>
        <small>{primeiro.detalhe}</small>
      </div>
      <ul>
        {outros.map((o) => (
          <li key={`${chave(o.d)}${o.titulo}`}>
            <b>{o.curto}</b>
            <span>{o.titulo}</span>
            <small>{o.detalhe}</small>
          </li>
        ))}
      </ul>
    </>
  )
}

function Mes({ dias, mes, hoje, onDia }) {
  const ano = dias[0].getFullYear()
  const festasPerto = { ...festas(ano), ...festas(ano + 1) }
  return (
    <div className="cm" role="group" aria-label={`Calendário de ${mes}`}>
      {DIAS.map((d) => (
        <b className="cab-d" key={d} aria-hidden="true">
          {d[0]}
        </b>
      ))}
      {Array.from({ length: dias[0].getDay() }, (_, i) => (
        <span key={`vazio${i}`} />
      ))}
      {dias.map((d, i) => {
        const { k, destaques, semana } = doDia(d)
        const conteudo = (
          <>
            <i className="num">{d.getDate()}</i>
            {i > 0 && d.getDate() === 1 && <em className="rv">{MESES[d.getMonth()].slice(0, 3).toLowerCase()}</em>}
            {festasPerto[k] && <Estrela className="fst" role="img" aria-label={festasPerto[k]} />}
            {destaques.map((o) => (
              <em key={o.titulo}>{o.curto}</em>
            ))}
            {semana
              .filter((e) => e.cadaDias)
              .map((e) => (
                <em className="rv" key={e.titulo}>
                  {e.titulo}
                </em>
              ))}
            <span className="brs">
              {semana.map((e) => (
                <u key={e.titulo} style={{ background: e.cor }} />
              ))}
            </span>
          </>
        )
        const comum = {
          className: classes('dc', destaques.length && 'esp', k === hoje && 'hj', k < hoje && 'foi'),
          style: { '--o': i },
        }
        if (k < hoje || !(destaques.length || semana.length))
          return (
            <span key={k} {...comum}>
              {conteudo}
            </span>
          )
        const nomes = [...destaques, ...semana].map((e) => e.titulo).join(', ')
        return (
          <button
            key={k}
            {...comum}
            aria-label={`${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}: ${nomes}`}
            onClick={() => onDia(d)}
          >
            {conteudo}
          </button>
        )
      })}
    </div>
  )
}

function DiaDetalhado({ d, dia, ordem, hoje, foco }) {
  const cartao = useRef(null)
  const { k, destaques, semana } = dia
  const principal = [...semana].sort((a, b) => PRIORIDADE.indexOf(a.arte) - PRIORIDADE.indexOf(b.arte))[0]

  useEffect(() => {
    if (!foco) return
    cartao.current.scrollIntoView({ block: 'center', behavior: calmo ? 'auto' : 'smooth' })
    cartao.current.focus({ preventScroll: true })
  }, [foco])

  return (
    <div
      ref={cartao}
      id={`d-${k}`}
      tabIndex={foco ? -1 : undefined}
      className={classes('ct', destaques.length && 'esp', k === hoje && 'hj', foco && 'foco')}
      style={{ '--o': ordem, '--c': principal ? principal.cor : '#ffb163' }}
    >
      <strong>{doisDigitos(d.getDate())}</strong>
      <small>{k === hoje ? 'Hoje' : DIAS_CURTOS[d.getDay()]}</small>
      <ul>
        {destaques.map((o) => (
          <li className="fx" key={o.titulo}>
            <b>{o.titulo}</b>
            {o.detalhe && <span>{o.detalhe}</span>}
            {o.inscricao && (
              <a href={o.inscricao} target="_blank" rel="noopener">
                Inscrever-se
              </a>
            )}
          </li>
        ))}
        {semana.map((e) => (
          <li key={e.titulo} style={{ '--c': e.cor }}>
            <b>{e.titulo}</b>
            <span>{horario(e)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Um cartão por dia, de hoje em diante. Só entram as colunas (dias da semana) que têm algo no mês */
function Detalhes({ dias, hoje, foco }) {
  const lista = dias.filter((d) => chave(d) >= hoje).map((d) => ({ d, dia: doDia(d) }))
  const tem = ({ dia }) => dia.destaques.length || dia.semana.length
  const colunas = [0, 1, 2, 3, 4, 5, 6].filter((c) => lista.some((x) => x.d.getDay() === c && tem(x)))
  const antes = colunas.filter((c) => c < lista[0].d.getDay()).length
  const depois = colunas.filter((c) => c > lista[lista.length - 1].d.getDay()).length
  const vazios = (n, nome) => Array.from({ length: n }, (_, i) => <span className="vz" key={`${nome}${i}`} />)
  const visiveis = lista.filter(({ d }) => colunas.includes(d.getDay()))

  return (
    <div className="cd" style={{ '--n': colunas.length }}>
      {antes < colunas.length && vazios(antes, 'antes')}
      {visiveis.map((x, i) =>
        tem(x) ? (
          <DiaDetalhado
            key={x.dia.k}
            d={x.d}
            dia={x.dia}
            hoje={hoje}
            foco={foco === x.dia.k}
            ordem={visiveis.slice(0, i).filter(tem).length}
          />
        ) : (
          <span className="vz" key={x.dia.k} />
        ),
      )}
      {vazios(depois, 'depois')}
    </div>
  )
}

/* O tempo da igreja: o mês inteiro numa fita só, com a explicação guardada */
function Liturgia({ tempo, faixas, mes }) {
  const doMes = Object.entries(festas(Number(mes.slice(0, 4)))).filter(([dia]) => dia.startsWith(mes))
  return (
    <div className="lit" id="lit">
      <div className="fitaL" aria-hidden="true">
        {faixas.map((f) => (
          <span key={f.de} style={{ '--d': f.ate - f.de + 1, '--q': TEMPOS[f.tempo].cor }} />
        ))}
      </div>
      <details key={mes}>
        <summary>{TEMPOS[tempo].nome}</summary>
        <p>{TEMPOS[tempo].frase}</p>
        <ul>
          {faixas.map((f) => (
            <li key={f.de}>
              <u style={{ '--q': TEMPOS[f.tempo].cor }} />
              {TEMPOS[f.tempo].nome}, {f.de === f.ate ? `dia ${f.de}` : `${f.de} a ${f.ate}`}
            </li>
          ))}
        </ul>
        {doMes.length > 0 && (
          <ul>
            {doMes.map(([dia, nome]) => (
              <li key={dia}>
                <Estrela aria-hidden="true" />
                <b>{nome}</b>dia {Number(dia.slice(8))}
              </li>
            ))}
          </ul>
        )}
      </details>
    </div>
  )
}

/* Dia e horário fixos de cada encontro */
const Fixos = ({ lista }) => (
  <ul>
    {lista.map((e) => (
      <li key={e.titulo}>
        <u style={{ background: e.cor }} />
        <b>{e.titulo}</b>{' '}
        <span>
          {DIAS[e.dia]}, {horario(e)}
          {e.cadaDias ? ', a cada 15 dias' : ''}
        </span>
      </li>
    ))}
  </ul>
)

/* Calendário do mês: um cartão de vidro sobre o tecido de linho */
export default function Agenda() {
  const agora = useMemo(agoraEmFortaleza, [])
  const hoje = chave(agora)
  const [distancia, setDistancia] = useState(0)
  const [detalhado, setDetalhado] = useState(false)
  const [foco, setFoco] = useState(null)

  const dias = useMemo(() => diasDoMes(agora, distancia), [agora, distancia])
  const { tempo, faixas } = useMemo(() => liturgiaDoMes(dias, agora, distancia), [dias, agora, distancia])
  /* em recesso, ou com data de início ainda por vir */
  const parou = (e) => emRecesso(e.arte, agora) || Boolean(e.desde && e.desde > hoje)
  const parados = encontros.filter(parou)

  const muda = (n) => {
    setDistancia(distancia + n)
    setFoco(null)
  }
  /* a grade do mês atual mostra também o começo do seguinte: tocar num desses dias leva para o mês dele */
  const abreDia = (d) => {
    if (d.getMonth() !== dias[0].getMonth()) setDistancia(distancia + 1)
    setFoco(chave(d))
    setDetalhado(true)
  }
  const ano = dias[0].getFullYear()
  const mes = MESES[dias[0].getMonth()]

  return (
    <section id="agenda">
      <div className="w">
        <div className={classes('cal-v', detalhado && 'det')} id="cal">
          {/* o mês envelhece: no HTML gerado pelo build ficam só os avisos e a lista fixa abaixo */}
          {!import.meta.env.SSR && (
            <>
              <div className="cal-t">
                <div>
                  <h2 id="cal-mes" aria-live="polite">
                    {mes}
                    {ano !== agora.getFullYear() && (
                      <>
                        {' '}
                        <sup>{ano}</sup>
                      </>
                    )}
                  </h2>
                  <span className="cal-n">Nossa agenda</span>
                </div>
                <div className="cal-b">
                  <button id="cal-ant" aria-label="Mês anterior" disabled={distancia <= 0} onClick={() => muda(-1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M15 5l-7 7 7 7" />
                    </svg>
                  </button>
                  <button id="cal-seg" aria-label="Próximo mês" disabled={distancia >= MESES_A_FRENTE} onClick={() => muda(1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <button
                    className="btn"
                    id="cal-ver"
                    aria-pressed={detalhado}
                    onClick={() => {
                      setDetalhado(!detalhado)
                      setFoco(null)
                    }}
                  >
                    {detalhado ? 'Ver calendário' : 'Ver detalhes'}
                  </button>
                </div>
              </div>
              <div className="cal-g">
                <div className="prox" id="cal-prox">
                  <Proximos agora={agora} />
                </div>
                <div id="cal-corpo">
                  {detalhado ? (
                    <Detalhes key={distancia} dias={dias} hoje={hoje} foco={foco} />
                  ) : (
                    <Mes key={distancia} dias={diasDaGrade(dias, agora, distancia)} mes={mes} hoje={hoje} onDia={abreDia} />
                  )}
                </div>
              </div>
            </>
          )}
          <div className="cal-i">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9M10 20a2.2 2.2 0 0 0 4 0" />
            </svg>
            <p>
              <b>Mudou de última hora?</b> Cancelamentos e outras mudanças repentinas são avisados no nosso Instagram.
            </p>
            <a href={links.instagram} target="_blank" rel="noopener">
              Ver @iccidadeverde
            </a>
          </div>
          <div className="cal-l" id="cal-leg">
            <Fixos lista={encontros.filter((e) => !parou(e))} />
            {parados.length > 0 && (
              <div className="cal-r">
                <h3>Em recesso por enquanto</h3>
                <p>Estes encontros estão temporariamente sem datas. Os dias e horários fixos continuam sendo estes:</p>
                <Fixos lista={parados} />
              </div>
            )}
          </div>
          {!import.meta.env.SSR && <Liturgia tempo={tempo} faixas={faixas} mes={chave(dias[0]).slice(0, 7)} />}
        </div>
      </div>
    </section>
  )
}
