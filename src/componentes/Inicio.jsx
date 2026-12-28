import QuadroEncontro from './QuadroEncontro'

/* fonte Cinzel Decorative: maiúscula sai enfeitada, minúscula sai simples. AJUSTE: distância até a letra seguinte */
const BEM_VINDO = [...'BeM-viNdO']
const AJUSTE = { 0: -10, 3: -50, 7: 15 }

export default function Inicio() {
  return (
    <section id="inicio">
      <div className="f" aria-hidden="true"></div>
      <svg className="est" style={{ left: '7%', top: '19%', width: 44, '--a': '0s' }} viewBox="-1 -1 2 2" aria-hidden="true">
        <use href="#e4" />
      </svg>
      <svg className="est" style={{ left: '3.2%', top: '30%', width: 20, '--a': '-1.5s' }} viewBox="-1 -1 2 2" aria-hidden="true">
        <use href="#e4" />
      </svg>
      <svg
        className="est"
        style={{ right: '9%', top: '16%', width: 30, '--a': '-3s', fill: 'var(--menta)' }}
        viewBox="-1 -1 2 2"
        aria-hidden="true"
      >
        <use href="#e4" />
      </svg>
      <div className="w">
        <h1>
          <b className="so-leitor">Bem-vindo à Igreja de Cristo Cidade Verde, em Nova Parnamirim</b>
          {BEM_VINDO.map((letra, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i, '--c': AJUSTE[i] }}>
              {letra}
            </span>
          ))}
          <div className="mao" aria-hidden="true">
            que bom ter você aqui
          </div>
        </h1>
        <div className="pe">
          <div className="vidro escuro painel">
            <p>Somos a Igreja de Cristo Cidade Verde, em Nova Parnamirim. Venha como está. Há um lugar para você à mesa.</p>
            <div className="acoes">
              <a className="btn sol" href="#programacao">
                Ver a semana
              </a>
              <a className="btn" href="#contato">
                Como chegar
              </a>
            </div>
          </div>
          <QuadroEncontro />
        </div>
      </div>
    </section>
  )
}
