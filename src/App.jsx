import { useEffect, useRef, useState } from 'react'
import Agenda from './componentes/Agenda'
import Cabecalho from './componentes/Cabecalho'
import Contato from './componentes/Contato'
import Doacoes from './componentes/Doacoes'
import Eventos from './componentes/Eventos'
import Firmados from './componentes/Firmados'
import Fitas from './componentes/Fitas'
import Icones from './componentes/Icones'
import Inicio from './componentes/Inicio'
import Leitor, { pontoDaRota } from './componentes/Leitor'
import Palavra from './componentes/Palavra'
import Programacao from './componentes/Programacao'
import Projetos from './componentes/Projetos'
import QuemSomos from './componentes/QuemSomos'
import Rodape from './componentes/Rodape'
import Trilho from './componentes/Trilho'
import { useEntrada } from './hooks/useEntrada'
import { useRota } from './lib/rota'

export default function App() {
  const rota = useRota()
  const doando = rota === '#doar'
  const doacoes = useRef(null)
  const [parte, setParte] = useState('Início')
  const [estacao, setEstacao] = useState('verao')
  useEntrada()
  /* links diretos para uma seção: ela só existe depois que o React monta a página */
  useEffect(() => {
    const alvo = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1))
    if (alvo) alvo.scrollIntoView({ behavior: 'instant' })
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('doando', doando)
  }, [doando])
  return (
    <>
      <Cabecalho doando={doando} doacoes={doacoes} parte={parte} estacao={estacao} />
      <div inert={doando}>
        <Trilho onParte={setParte} />
        <main>
          <Inicio />
          <Icones />
          <Fitas />
          <QuemSomos />
          <Firmados emLeitura={pontoDaRota(rota)} />
          <Palavra />
          <Programacao />
          <Agenda onEstacao={setEstacao} />
          <Projetos />
          <Eventos />
          <Contato />
        </main>
        <Rodape />
      </div>
      <Doacoes aberta={doando} ref={doacoes} />
      <Leitor rota={rota} />
    </>
  )
}
