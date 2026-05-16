import { BarraProgresso } from '../componentes/BarraProgresso'
import { IndicadorStreak } from '../componentes/IndicadorStreak'
import { planos, refeicoesDia } from '../dados/planos'

export function PainelPagina({
  sessao,
  tipoDieta,
  dadosPessoa,
  resumoPlano,
  totaisConsumidos,
  aguaAtual,
  refeicoesConcluidas,
  anotacoes,
  streakAtual,
  ultimoRegistro,
  historicoRegistro,
  mensagemRegistro,
  onRegistrarHoje,
  onAlternarRefeicaoDia,
  onSetAnotacoes,
  onSetAguaAtual,
  onLimparPainelDia,
}) {
  return (
    <div className="pagina-grade">
      <section className="topo-painel">
        <div className="hero-interno">
          <div>
            <span className="etiqueta">Painel diario</span>
            <h1>Ola, {dadosPessoa.nome || sessao.nome}. Seu plano esta pronto para hoje.</h1>
            <p>
              Meta atual: {planos[tipoDieta].titulo}. Aqui voce ve o essencial do dia de forma
              rapida e clara.
            </p>
          </div>

          <IndicadorStreak streakAtual={streakAtual} />
        </div>

        <aside className="cartao streak">
          <div className="linha-titulo">
            <div>
              <span className="legenda">Streak diario</span>
              <h2>{streakAtual} dias</h2>
            </div>
            <div className="chama">7</div>
          </div>

          <p>Volte todo dia e registre sua alimentacao para manter sua sequencia crescendo.</p>

          <div className="grade-streak">
            <div>
              <span className="legenda">Ultimo registro</span>
              <strong>{ultimoRegistro || 'Sem registro ainda'}</strong>
            </div>
            <div>
              <span className="legenda">Dias salvos</span>
              <strong>{historicoRegistro.length}</strong>
            </div>
          </div>

          <button type="button" className="botao-principal cheio" onClick={onRegistrarHoje}>
            Registrar alimentacao de hoje
          </button>

          {mensagemRegistro && <p className="mensagem">{mensagemRegistro}</p>}
        </aside>
      </section>

      <section className="secao grade-dupla">
        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Consumo do dia</span>
              <h2>Progresso nutricional</h2>
            </div>
          </div>

          <div className="grade-progresso">
            <BarraProgresso
              titulo="Calorias"
              atual={totaisConsumidos.calorias}
              meta={resumoPlano.calorias}
              unidade="kcal"
            />
            <BarraProgresso
              titulo="Proteinas"
              atual={totaisConsumidos.proteinas}
              meta={resumoPlano.proteinas}
              unidade="g"
            />
            <BarraProgresso
              titulo="Carboidratos"
              atual={totaisConsumidos.carboidratos}
              meta={resumoPlano.carboidratos}
              unidade="g"
            />
            <BarraProgresso
              titulo="Gorduras"
              atual={totaisConsumidos.gorduras}
              meta={resumoPlano.gorduras}
              unidade="g"
            />
          </div>
        </div>

        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Habitos</span>
              <h2>Agua e rotina</h2>
            </div>
          </div>

          <BarraProgresso
            titulo="Hidratacao"
            atual={aguaAtual}
            meta={dadosPessoa.metaAgua}
            unidade="L"
          />

          <div className="agua-acoes">
            <button
              type="button"
              className="botao-secundario pequeno"
              onClick={() =>
                onSetAguaAtual((valor) => Number(Math.max(0, Number(valor) - 0.3).toFixed(1)))
              }
            >
              -300 ml
            </button>
            <button
              type="button"
              className="botao-principal pequeno"
              onClick={() => onSetAguaAtual((valor) => Number((Number(valor) + 0.3).toFixed(1)))}
            >
              +300 ml
            </button>
          </div>

          <div className="mini-grade">
            <div className="mini-cartao">
              <span className="legenda">Objetivo atual</span>
              <strong>{planos[tipoDieta].titulo}</strong>
            </div>
            <div className="mini-cartao">
              <span className="legenda">Refeicoes feitas</span>
              <strong>
                {refeicoesConcluidas.length}/{refeicoesDia.length}
              </strong>
            </div>
          </div>
        </div>
      </section>

      <section className="secao grade-dupla">
        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Checklist</span>
              <h2>Check-in de refeicoes</h2>
            </div>
          </div>

          <div className="lista-check">
            {refeicoesDia.map((refeicaoDia) => (
              <button
                key={refeicaoDia}
                type="button"
                className={`check-item ${refeicoesConcluidas.includes(refeicaoDia) ? 'ativo' : ''}`}
                onClick={() => onAlternarRefeicaoDia(refeicaoDia)}
              >
                <span>{refeicoesConcluidas.includes(refeicaoDia) ? 'Feito' : 'Pendente'}</span>
                <strong>{refeicaoDia}</strong>
              </button>
            ))}
          </div>
        </div>

        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Observacoes</span>
              <h2>Anotacoes do dia</h2>
            </div>
          </div>

          <label className="anotacoes">
            Sua observacao
            <textarea
              rows="6"
              value={anotacoes}
              onChange={(evento) => onSetAnotacoes(evento.target.value)}
              placeholder="Exemplo: fome baixa a tarde, treino bom, jantar mais leve..."
            />
          </label>

          <button type="button" className="botao-secundario pequeno" onClick={onLimparPainelDia}>
            Limpar painel do dia
          </button>
        </div>
      </section>
    </div>
  )
}
