import { useState } from 'react'
import { categorias } from '../dados/planos'

export function ReceitasPagina({
  receitas,
  refeicoesPlano,
  onAdicionarReceita,
  onAdicionarReceitaPersonalizada,
  onAtualizarRefeicao,
  onRemoverRefeicao,
}) {
  const [busca, setBusca] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('Todas')

  const receitasFiltradas = receitas.filter((receita) => {
    const combinaBusca =
      receita.nome.toLowerCase().includes(busca.toLowerCase()) ||
      receita.descricao.toLowerCase().includes(busca.toLowerCase())
    const combinaCategoria = filtroCategoria === 'Todas' || receita.categoria === filtroCategoria

    return combinaBusca && combinaCategoria
  })

  return (
    <div className="pagina-grade">
      <section className="hero-interno">
        <div>
          <span className="etiqueta">Receitas e plano</span>
          <h1>Monte sua dieta com comidas prontas ou refeicoes criadas por voce.</h1>
          <p>Use o banco de receitas para acelerar a montagem e deixe o plano com a sua cara.</p>
        </div>
      </section>

      <section className="secao grade-dupla ampla">
        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Banco de receitas</span>
              <h2>Comidas prontas</h2>
            </div>
          </div>

          <div className="filtros">
            <input
              type="text"
              value={busca}
              onChange={(evento) => setBusca(evento.target.value)}
              placeholder="Buscar por nome ou ingrediente"
            />

            <select
              value={filtroCategoria}
              onChange={(evento) => setFiltroCategoria(evento.target.value)}
            >
              {categorias.map((categoria) => (
                <option key={categoria} value={categoria}>
                  {categoria}
                </option>
              ))}
            </select>
          </div>

          <div className="lista-receitas">
            {receitasFiltradas.length > 0 ? (
              receitasFiltradas.map((receita) => (
                <article key={receita.id} className="item-receita">
                  <div className="topo-receita">
                    <div>
                      <span className="tag">{receita.categoria}</span>
                      <h3>{receita.nome}</h3>
                    </div>
                    <button
                      type="button"
                      className="botao-texto"
                      onClick={() => onAdicionarReceita(receita)}
                    >
                      Adicionar
                    </button>
                  </div>

                  <p>{receita.descricao}</p>

                  <div className="macros">
                    <span>{receita.calorias} kcal</span>
                    <span>{receita.proteinas}P</span>
                    <span>{receita.carboidratos}C</span>
                    <span>{receita.gorduras}G</span>
                  </div>
                </article>
              ))
            ) : (
              <p className="aviso">Nenhuma receita encontrada com esse filtro.</p>
            )}
          </div>
        </div>

        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Plano editavel</span>
              <h2>Suas refeicoes</h2>
            </div>
            <button
              type="button"
              className="botao-secundario pequeno"
              onClick={onAdicionarReceitaPersonalizada}
            >
              Nova refeicao
            </button>
          </div>

          <div className="lista-plano">
            {refeicoesPlano.length > 0 ? (
              refeicoesPlano.map((refeicao) => (
                <article key={refeicao.idPlano} className="item-plano">
                  <div className="topo-plano">
                    <input
                      type="text"
                      value={refeicao.nome}
                      onChange={(evento) =>
                        onAtualizarRefeicao(refeicao.idPlano, 'nome', evento.target.value)
                      }
                    />

                    <button
                      type="button"
                      className="botao-texto remover"
                      onClick={() => onRemoverRefeicao(refeicao.idPlano)}
                    >
                      Remover
                    </button>
                  </div>

                  <div className="grade-plano">
                    <label>
                      Categoria
                      <select
                        value={refeicao.categoria}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'categoria', evento.target.value)
                        }
                      >
                        {categorias
                          .filter((categoria) => categoria !== 'Todas')
                          .map((categoria) => (
                            <option key={categoria} value={categoria}>
                              {categoria}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label>
                      Quantidade
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        value={refeicao.quantidade}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'quantidade', evento.target.value)
                        }
                      />
                    </label>

                    <label>
                      Calorias
                      <input
                        type="number"
                        value={refeicao.calorias}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'calorias', evento.target.value)
                        }
                      />
                    </label>

                    <label>
                      Proteinas
                      <input
                        type="number"
                        value={refeicao.proteinas}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'proteinas', evento.target.value)
                        }
                      />
                    </label>

                    <label>
                      Carboidratos
                      <input
                        type="number"
                        value={refeicao.carboidratos}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'carboidratos', evento.target.value)
                        }
                      />
                    </label>

                    <label>
                      Gorduras
                      <input
                        type="number"
                        value={refeicao.gorduras}
                        onChange={(evento) =>
                          onAtualizarRefeicao(refeicao.idPlano, 'gorduras', evento.target.value)
                        }
                      />
                    </label>
                  </div>

                  <label className="descricao-plano">
                    Descricao
                    <textarea
                      rows="2"
                      value={refeicao.descricao}
                      onChange={(evento) =>
                        onAtualizarRefeicao(refeicao.idPlano, 'descricao', evento.target.value)
                      }
                    />
                  </label>
                </article>
              ))
            ) : (
              <p className="aviso">Seu plano esta vazio. Adicione uma receita ou crie uma manual.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
