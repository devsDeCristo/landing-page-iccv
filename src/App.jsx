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
import { useFundos } from './hooks/useFundos'
import { useRota } from './lib/rota'

export default function App() {
  const rota = useRota()
  const doando = rota === '#doar'
  const doacoes = useRef(null)
  const [parte, setParte] = useState('Início')
  useEntrada()
  useFundos()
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
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho doando={doando} doacoes={doacoes} parte={parte} />

      <div inert={doando}>
        <Trilho onParte={setParte} />
        <main id="conteudo" tabIndex="-1">
          <Inicio />
          <Icones />
          <Fitas />
          <QuemSomos />
          <Firmados emLeitura={pontoDaRota(rota)} />
          <Palavra />
          <Programacao />
          <Agenda />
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
