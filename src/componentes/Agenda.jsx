import { useEffect, useMemo, useRef, useState } from 'react'
import { encontros } from '../dados/agenda'
import { calmo } from '../lib/ambiente'
import { ESTACOES, festas, TEMPOS } from '../lib/liturgia'
import { diasDoMes, doDia, roupaDoMes } from '../lib/mes'
import { agoraEmFortaleza, chave, DIAS, DIAS_CURTOS, doisDigitos, horaCurta, MEIA_NOITE, MESES } from '../lib/tempo'

/* Num dia com mais de um encontro, a cor do número segue esta ordem */
const PRIORIDADE = ['louvor', 'sala', 'ebd', 'circulo', 'oracao', 'teleios', 'ezer', 'conexao']
const MESES_A_FRENTE = 11
const horario = (e) => (e.fim ? `5h à ${MEIA_NOITE}` : horaCurta(e.hora))
const classes = (...c) => c.filter(Boolean).join(' ')

const Estrela = (props) => (
  <svg viewBox="-1 -1 2 2" {...props}>
    <use href="#e4" />
  </svg>
)

/* O que cai do céu em cada estação: brilhos, folhas, chuva ou pétalas */
function Queda({ estacao }) {
  const inverno = estacao === 'inverno'
  const { cores } = ESTACOES[estacao]
  return (
    <div className={`queda ${estacao}`} aria-hidden="true">
      {!calmo &&
        Array.from({ length: inverno ? 22 : 14 }, (_, i) => (
          <b
            key={i}
            style={{
              '--x': `${(i * 37 + 11) % 100}%`,
              '--y': `${(i * 53 + 7) % 96}%`,
              '--t': `${inverno ? 18 + (i % 3) * 8 : 12 + (i % 4) * 4}px`,
              '--d': `${inverno ? 2.6 + (i % 5) * 0.4 : 13 + (i % 5) * 3}s`,
              '--a': `${-(i * 2.3)}s`,
              '--q': cores[i % cores.length],
            }}
          />
        ))}
    </div>
  )
}

function Mes({ dias, hoje, onDia }) {
  const nomeDoMes = MESES[dias[0].getMonth()]
  const festasDoAno = festas(dias[0].getFullYear())
  return (
    <div className="cm" role="table" aria-label={`Calendário de ${nomeDoMes}`}>
      {DIAS.map((d) => (
        <b className="cab-d" key={d} aria-label={d}>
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
            <i className="num">{i + 1}</i>
            {festasDoAno[k] && <Estrela className="fst" role="img" aria-label={festasDoAno[k]} />}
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
                <u key={e.titulo} style={{ background: e.cor[0] }} />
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
          <button key={k} {...comum} aria-label={`${i + 1} de ${nomeDoMes}: ${nomes}`} onClick={() => onDia(k)}>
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
      style={{ '--o': ordem, '--c': principal ? principal.cor[1] : '#8f1d18' }}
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
          <li key={e.titulo} style={{ '--c': e.cor[1] }}>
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

function Liturgia({ tempo, faixas, mes }) {
  const doMes = Object.entries(festas(Number(mes.slice(0, 4)))).filter(([dia]) => dia.startsWith(mes))
  return (
    <div className="lit" id="lit">
      <h3>{TEMPOS[tempo].nome}</h3>
      <p>{TEMPOS[tempo].frase}</p>
      <div className="fitaL" aria-hidden="true">
        {faixas.map((f) => (
          <span key={f.de} style={{ '--d': f.ate - f.de + 1, '--q': TEMPOS[f.tempo].cor }} />
        ))}
      </div>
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
    </div>
  )
}

/* Calendário do mês. O fundo muda com a estação do ano, e as cores do painel, com o tempo litúrgico */
export default function Agenda({ onEstacao }) {
  const agora = useMemo(agoraEmFortaleza, [])
  const hoje = chave(agora)
  const [distancia, setDistancia] = useState(0)
  const [detalhado, setDetalhado] = useState(false)
  const [foco, setFoco] = useState(null)

  const dias = useMemo(() => diasDoMes(agora, distancia), [agora, distancia])
  const { estacao, tempo, faixas } = useMemo(() => roupaDoMes(dias, agora, distancia), [dias, agora, distancia])
  /* cada azulejo só é baixado quando a sua estação aparece */
  const [vistas, setVistas] = useState([estacao])
  if (!vistas.includes(estacao)) setVistas([...vistas, estacao])

  useEffect(() => onEstacao(estacao), [estacao, onEstacao])

  const muda = (n) => {
    setDistancia(distancia + n)
    setFoco(null)
  }
  const ano = dias[0].getFullYear()

  return (
    <section id="agenda">
      <div className="ests" aria-hidden="true">
        {Object.keys(ESTACOES).map((e) => (
          <i key={e} className={classes(e, vistas.includes(e) && 'usa', e === estacao && 'on')} />
        ))}
      </div>
      <Queda key={estacao} estacao={estacao} />
      <div className="w">
        <div className={classes('cal-v', `t-${tempo}`, detalhado && 'det')} id="cal">
          {/* o mês envelhece: no HTML gerado pelo build fica só a lista fixa abaixo */}
          {!import.meta.env.SSR && (
            <>
              <div className="cal-t">
                <div>
                  <span className="mao">Nossa agenda</span>
                  <h2 id="cal-mes" aria-live="polite">
                    {MESES[dias[0].getMonth()]}
                    {ano !== agora.getFullYear() && (
                      <>
                        {' '}
                        <sup>{ano}</sup>
                      </>
                    )}
                  </h2>
                  <p id="cal-tempo">
                    <span>
                      <u />
                      {TEMPOS[tempo].nome}
                    </span>
                    <span>{ESTACOES[estacao].nome}</span>
                  </p>
                </div>
                <div className="cal-b">
                  <button id="cal-ant" aria-label="Mês anterior" disabled={distancia <= 0} onClick={() => muda(-1)}>
                    ←
                  </button>
                  <button id="cal-seg" aria-label="Próximo mês" disabled={distancia >= MESES_A_FRENTE} onClick={() => muda(1)}>
                    →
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
              <div id="cal-corpo" key={`${distancia}${detalhado}`}>
                {detalhado ? (
                  <Detalhes dias={dias} hoje={hoje} foco={foco} />
                ) : (
                  <Mes
                    dias={dias}
                    hoje={hoje}
                    onDia={(k) => {
                      setFoco(k)
                      setDetalhado(true)
                    }}
                  />
                )}
              </div>
              <Liturgia tempo={tempo} faixas={faixas} mes={chave(dias[0]).slice(0, 7)} />
            </>
          )}
          <div className="cal-l">
            <h3>Esses você já conhece</h3>
            <ul id="cal-leg">
              {encontros.map((e) => (
                <li key={e.titulo}>
                  <u style={{ background: e.cor[0] }} />
                  <b>{e.titulo}</b>{' '}
                  <span>
                    {DIAS[e.dia]}, {horario(e)}
                    {e.cadaDias ? ', a cada 15 dias' : ''}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
