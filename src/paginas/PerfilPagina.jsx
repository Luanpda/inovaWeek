import { useNavigate } from 'react-router-dom'
import { CartaoObjetivo } from '../componentes/CartaoObjetivo'
import { planos } from '../dados/planos'

export function PerfilPagina({
  tipoDieta,
  dadosPessoa,
  resumoPlano,
  onSelecionarDieta,
  onAtualizarDadosPessoa,
  onAtualizarResumoPlano,
  onSalvarPerfil,
}) {
  const navigate = useNavigate()

  function salvar() {
    onSalvarPerfil()
    navigate('/painel')
  }

  return (
    <div className="pagina-grade">
      <section className="hero-interno">
        <div>
          <span className="etiqueta">Perfil e objetivo</span>
          <h1>Cadastre seus dados e defina a base da sua dieta.</h1>
          <p>
            Escolha o foco, salve o perfil e ajuste os numeros depois quando achar necessario.
          </p>
        </div>
      </section>

      <section className="secao">
        <div className="cabecalho-secao">
          <div>
            <span className="legenda">Objetivo</span>
            <h2>Escolha seu foco</h2>
          </div>
        </div>

        <div className="grade-objetivos">
          {Object.entries(planos).map(([id, plano]) => (
            <CartaoObjetivo
              key={id}
              id={id}
              titulo={plano.titulo}
              descricao={plano.descricao}
              ativo={tipoDieta === id}
              onClick={onSelecionarDieta}
            />
          ))}
        </div>
      </section>

      <section className="secao grade-dupla">
        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Dados pessoais</span>
              <h2>Cadastro inicial</h2>
            </div>
          </div>

          <div className="grade-formulario">
            <label>
              Nome
              <input
                type="text"
                value={dadosPessoa.nome}
                onChange={(evento) => onAtualizarDadosPessoa('nome', evento.target.value)}
                placeholder="Seu nome"
              />
            </label>

            <label>
              Idade
              <input
                type="number"
                value={dadosPessoa.idade}
                onChange={(evento) => onAtualizarDadosPessoa('idade', evento.target.value)}
              />
            </label>

            <label>
              Peso (kg)
              <input
                type="number"
                value={dadosPessoa.peso}
                onChange={(evento) => onAtualizarDadosPessoa('peso', evento.target.value)}
              />
            </label>

            <label>
              Altura (cm)
              <input
                type="number"
                value={dadosPessoa.altura}
                onChange={(evento) => onAtualizarDadosPessoa('altura', evento.target.value)}
              />
            </label>

            <label>
              Sexo
              <select
                value={dadosPessoa.sexo}
                onChange={(evento) => onAtualizarDadosPessoa('sexo', evento.target.value)}
              >
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
              </select>
            </label>

            <label>
              Nivel de atividade
              <select
                value={dadosPessoa.atividade}
                onChange={(evento) => onAtualizarDadosPessoa('atividade', evento.target.value)}
              >
                <option value="1.2">Baixo</option>
                <option value="1.375">Leve</option>
                <option value="1.55">Moderado</option>
                <option value="1.725">Alto</option>
                <option value="1.9">Muito alto</option>
              </select>
            </label>

            <label>
              Meta de agua (L)
              <input
                type="number"
                step="0.1"
                value={dadosPessoa.metaAgua}
                onChange={(evento) => onAtualizarDadosPessoa('metaAgua', evento.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="cartao">
          <div className="cabecalho-secao">
            <div>
              <span className="legenda">Macros editaveis</span>
              <h2>Ajuste fino</h2>
            </div>
          </div>

          <div className="grade-resumo">
            <label>
              Calorias
              <input
                type="number"
                value={resumoPlano.calorias}
                onChange={(evento) => onAtualizarResumoPlano('calorias', evento.target.value)}
              />
            </label>

            <label>
              Proteinas (g)
              <input
                type="number"
                value={resumoPlano.proteinas}
                onChange={(evento) => onAtualizarResumoPlano('proteinas', evento.target.value)}
              />
            </label>

            <label>
              Carboidratos (g)
              <input
                type="number"
                value={resumoPlano.carboidratos}
                onChange={(evento) => onAtualizarResumoPlano('carboidratos', evento.target.value)}
              />
            </label>

            <label>
              Gorduras (g)
              <input
                type="number"
                value={resumoPlano.gorduras}
                onChange={(evento) => onAtualizarResumoPlano('gorduras', evento.target.value)}
              />
            </label>
          </div>

          <button type="button" className="botao-principal cheio" onClick={salvar}>
            Salvar perfil e continuar
          </button>
        </div>
      </section>
    </div>
  )
}
