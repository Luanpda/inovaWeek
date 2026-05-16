import { Link } from 'react-router-dom'
import { IndicadorStreak } from '../componentes/IndicadorStreak'
import { MarcaLogo } from '../componentes/MarcaLogo'

const destaques = [
  {
    titulo: 'Escolha um objetivo',
    texto: 'Ganhar massa, emagrecer ou montar tudo livremente com poucos cliques.',
  },
  {
    titulo: 'Use receitas prontas',
    texto: 'Comece rapido com comidas ja cadastradas e ajuste os macros quando quiser.',
  },
  {
    titulo: 'Visualize sua sequencia',
    texto: 'Um indicador simples mostra se voce esta mantendo a rotina da dieta.',
  },
]

export function InicioPagina({ sessao, streakAtual }) {
  const streakVisual = sessao.logado ? streakAtual : 5

  return (
    <div className="pagina-inicial">
      <header className="topo-inicial">
        <MarcaLogo compacta texto="VivaDieta" />

        <div className="acoes-topo-inicial">
          {sessao.logado ? (
            <>
              <Link className="botao-secundario pequeno" to="/receitas">
                Receitas
              </Link>
              <Link className="botao-principal pequeno" to="/painel">
                Abrir painel
              </Link>
            </>
          ) : (
            <>
              <Link className="botao-secundario pequeno" to="/login">
                Ja tenho acesso
              </Link>
              <Link className="botao-principal pequeno" to="/login">
                Entrar agora
              </Link>
            </>
          )}
        </div>
      </header>

      <section className="hero-inicial">
        <div className="hero-principal">
          <span className="etiqueta">Dieta mais intuitiva</span>
          <h1>Planeje sua alimentacao, acompanhe o streak e mantenha a rotina com clareza.</h1>
          <p>
            O app foi simplificado para voce bater o olho, entender o plano do dia e registrar sua
            evolucao sem excesso de informacao.
          </p>

          <div className="acoes-hero">
            <Link className="botao-principal" to={sessao.logado ? '/painel' : '/login'}>
              {sessao.logado ? 'Continuar no painel' : 'Comecar agora'}
            </Link>
            <Link className="botao-secundario" to={sessao.logado ? '/receitas' : '/login'}>
              Ver receitas
            </Link>
          </div>
        </div>

        <div className="vitrine-inicial">
          <MarcaLogo
            texto="VivaDieta"
            subtitulo="Nutricao, rotina e consistencia em um unico lugar"
          />
          <IndicadorStreak streakAtual={streakVisual} />

          <div className="mini-grade">
            <div className="mini-cartao">
              <span className="legenda">Fluxo rapido</span>
              <strong>Objetivo, macros e refeicoes</strong>
            </div>

            <div className="mini-cartao">
              <span className="legenda">Consistencia</span>
              <strong>Check-in diario e agua</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="cabecalho-secao">
          <div>
            <span className="legenda">Como usar</span>
            <h2>Uma experiencia mais clara</h2>
          </div>
        </div>

        <div className="grade-destaques">
          {destaques.map((item) => (
            <article key={item.titulo} className="cartao destaque-cartao">
              <strong>{item.titulo}</strong>
              <p>{item.texto}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
