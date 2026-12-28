import { useEffect, useState } from 'react'
import { encontros } from '../dados/agenda'
import { links, LOCAL_COMPLETO } from '../dados/igreja'
import { baixaArquivo } from '../lib/ambiente'
import { arquivoIcs, linkGoogle } from '../lib/convite'
import { situacao } from '../lib/semana'
import { agoraEmFortaleza, diaBarraMes, DIAS } from '../lib/tempo'

const chaveDe = (s) => [s.tipo, s.encontro.arte, s.quando, s.salaAberta].join()
const externo = { target: '_blank', rel: 'noopener' }

/* Convite para o Google Agenda e o Calendário da Apple */
function Convite({ encontro, inicio, tipo }) {
  const [repete, setRepete] = useState(false)
  const [aviso, setAviso] = useState('')

  const apple = () => {
    try {
      baixaArquivo(arquivoIcs(encontro, inicio, repete), `${encontro.arte}-cidade-verde.ics`, 'text/calendar')
      setAviso('Abra o arquivo salvo para incluir no Calendário.')
    } catch {
      const dia = encontro.data ? diaBarraMes(encontro.data) : DIAS[encontro.dia]
      setAviso(`Não foi possível gerar o arquivo aqui. Anote: ${encontro.titulo}, ${dia} às ${encontro.hora}. ${LOCAL_COMPLETO}`)
    }
  }

  return (
    <>
      <div className="cals">
        <span>Adicionar ao calendário</span>
        <a className="cal" href={linkGoogle(encontro, inicio, repete)} {...externo} aria-label="Adicionar ao Google Agenda">
          Google Agenda
        </a>
        <button className="cal" onClick={apple} aria-label="Adicionar ao Calendário da Apple">
          Apple
        </button>
        {tipo === 'semana' && (
          <button className="rep" role="switch" aria-checked={repete} onClick={() => setRepete(!repete)}>
            {encontro.cadaDias === 14 ? 'Repetir a cada 15 dias' : 'Repetir toda semana'}
          </button>
        )}
      </div>
      <div id="calmsg" role="status">
        {aviso}
      </div>
    </>
  )
}

/* No HTML gerado pelo build não há "agora": mostra o culto de domingo, que vale em qualquer dia */
function QuadroFixo() {
  const culto = encontros.find((e) => e.aoVivo)
  return (
    <div id="proximo" className="vidro escuro">
      <small>Culto da semana</small>
      <b>
        {DIAS[culto.dia]}
        <br />
        {culto.titulo}
      </b>
      <i>{culto.hora}</i>
    </div>
  )
}

/* Quadro do início: data especial, encontro em andamento ou próximo encontro. Confere o relógio sozinho */
function QuadroVivo() {
  const [agora, setAgora] = useState(() => situacao(agoraEmFortaleza()))

  useEffect(() => {
    const confere = () => {
      if (document.hidden) return
      const nova = situacao(agoraEmFortaleza())
      setAgora((antes) => (chaveDe(antes) === chaveDe(nova) ? antes : nova))
    }
    const relogio = setInterval(confere, 30000)
    document.addEventListener('visibilitychange', confere)
    return () => {
      clearInterval(relogio)
      document.removeEventListener('visibilitychange', confere)
    }
  }, [])

  const { encontro, tipo, quando, inicio, salaAberta } = agora
  const vivo = tipo === 'agora'
  return (
    <div id="proximo" className={`vidro escuro${vivo ? ' vivo' : ''}`}>
      {salaAberta && (
        <a className="agora" href="#sala">
          Sala de Oração aberta agora
        </a>
      )}
      <small>{vivo ? 'Acontecendo agora' : 'Próximo encontro'}</small>
      <b>
        {!vivo && (
          <>
            {quando}
            <br />
          </>
        )}
        {encontro.titulo}
      </b>
      <i>{encontro.hora || diaBarraMes(encontro.data)}</i>
      {vivo && (
        <div className="cals">
          {encontro.aoVivo && (
            <>
              <span>Não pode vir hoje? Acompanhe pelo YouTube.</span>
              <a className="cal" href={links.aoVivo} {...externo}>
                Assistir ao vivo
              </a>
            </>
          )}
          <a className="cal" href="#contato">
            Como chegar
          </a>
        </div>
      )}
      {tipo === 'aberto' && (
        <div className="cals">
          <span>Horário a confirmar. Acompanhe pelo Instagram.</span>
          <a className="cal" href={links.instagram} {...externo}>
            Ver no Instagram
          </a>
        </div>
      )}
      {inicio && <Convite key={chaveDe(agora)} encontro={encontro} inicio={inicio} tipo={tipo} />}
    </div>
  )
}

export default import.meta.env.SSR ? QuadroFixo : QuadroVivo
