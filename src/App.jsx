import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { LayoutApp } from './componentes/LayoutApp'
import { receitasIniciais } from './dados/receitas'
import { resumoLivrePadrao } from './dados/planos'
import { usuarioPadrao } from './dados/usuario'
import { InicioPagina } from './paginas/InicioPagina'
import { LoginPagina } from './paginas/LoginPagina'
import { PainelPagina } from './paginas/PainelPagina'
import { PerfilPagina } from './paginas/PerfilPagina'
import { ReceitasPagina } from './paginas/ReceitasPagina'
import { calcularPlanoBase, obterSugestoesReceitas } from './utils/dieta'
import {
  carregarEstadoInicial,
  carregarSessaoInicial,
  chaveSessao,
  chaveStorage,
  criarItemPlano,
  diferencaDias,
  obterDataLocal,
} from './utils/estado'

function RotasProtegidas({ sessao, perfilConfigurado, children }) {
  const location = useLocation()

  if (!sessao.logado) {
    return <Navigate to="/login" replace state={{ origem: location.pathname }} />
  }

  if (!perfilConfigurado && location.pathname !== '/perfil') {
    return <Navigate to="/perfil" replace />
  }

  return children
}

function AppInterno() {
  const navigate = useNavigate()
  const [estadoInicial] = useState(() => carregarEstadoInicial())
  const [sessao, setSessao] = useState(() => carregarSessaoInicial())

  const [tipoDieta, setTipoDieta] = useState(estadoInicial.tipoDieta)
  const [dadosPessoa, setDadosPessoa] = useState(estadoInicial.dadosPessoa)
  const [resumoPlano, setResumoPlano] = useState(estadoInicial.resumoPlano)
  const [refeicoesPlano, setRefeicoesPlano] = useState(estadoInicial.refeicoesPlano)
  const [aguaAtual, setAguaAtual] = useState(estadoInicial.aguaAtual)
  const [refeicoesConcluidas, setRefeicoesConcluidas] = useState(estadoInicial.refeicoesConcluidas)
  const [anotacoes, setAnotacoes] = useState(estadoInicial.anotacoes)
  const [streakAtual, setStreakAtual] = useState(estadoInicial.streakAtual)
  const [ultimoRegistro, setUltimoRegistro] = useState(estadoInicial.ultimoRegistro)
  const [historicoRegistro, setHistoricoRegistro] = useState(estadoInicial.historicoRegistro)
  const [mensagemRegistro, setMensagemRegistro] = useState('')
  const [perfilConfigurado, setPerfilConfigurado] = useState(estadoInicial.perfilConfigurado)

  useEffect(() => {
    window.localStorage.setItem(
      chaveStorage,
      JSON.stringify({
        tipoDieta,
        dadosPessoa,
        resumoPlano,
        refeicoesPlano,
        aguaAtual,
        refeicoesConcluidas,
        anotacoes,
        streakAtual,
        ultimoRegistro,
        historicoRegistro,
        dataPainel: obterDataLocal(),
        perfilConfigurado,
      }),
    )
  }, [
    tipoDieta,
    dadosPessoa,
    resumoPlano,
    refeicoesPlano,
    aguaAtual,
    refeicoesConcluidas,
    anotacoes,
    streakAtual,
    ultimoRegistro,
    historicoRegistro,
    perfilConfigurado,
  ])

  useEffect(() => {
    window.localStorage.setItem(chaveSessao, JSON.stringify(sessao))
  }, [sessao])

  const totaisConsumidos = useMemo(
    () =>
      refeicoesPlano.reduce(
        (totais, refeicao) => {
          const quantidade = Number(refeicao.quantidade) || 0

          totais.calorias += (Number(refeicao.calorias) || 0) * quantidade
          totais.proteinas += (Number(refeicao.proteinas) || 0) * quantidade
          totais.carboidratos += (Number(refeicao.carboidratos) || 0) * quantidade
          totais.gorduras += (Number(refeicao.gorduras) || 0) * quantidade

          return totais
        },
        { calorias: 0, proteinas: 0, carboidratos: 0, gorduras: 0 },
      ),
    [refeicoesPlano],
  )

  function fazerLogin(email, senha) {
    if (email !== usuarioPadrao.email || senha !== usuarioPadrao.senha) {
      return false
    }

    setSessao({
      logado: true,
      email: usuarioPadrao.email,
      nome: dadosPessoa.nome || usuarioPadrao.nome,
    })

    navigate(perfilConfigurado ? '/painel' : '/perfil', { replace: true })
    return true
  }

  function fazerLogout() {
    setSessao({ logado: false, email: '', nome: '' })
    setMensagemRegistro('')
  }

  function selecionarDieta(novoTipo) {
    setTipoDieta(novoTipo)
    setMensagemRegistro('')

    const novoResumo =
      novoTipo === 'livre' ? resumoLivrePadrao : calcularPlanoBase(dadosPessoa, novoTipo)

    setResumoPlano(novoResumo)
    setRefeicoesPlano(
      obterSugestoesReceitas(novoTipo, receitasIniciais).map((receita) => criarItemPlano(receita)),
    )
  }

  function atualizarDadosPessoa(campo, valor) {
    setDadosPessoa((estadoAtual) => ({
      ...estadoAtual,
      [campo]: valor,
    }))
  }

  function atualizarResumoPlano(campo, valor) {
    setResumoPlano((estadoAtual) => ({
      ...estadoAtual,
      [campo]: valor,
    }))
  }

  function salvarPerfil() {
    const resumoCalculado =
      tipoDieta === 'livre' ? resumoPlano : calcularPlanoBase(dadosPessoa, tipoDieta)

    setResumoPlano((estadoAtual) => ({
      ...resumoCalculado,
      ...estadoAtual,
    }))
    setPerfilConfigurado(true)
    setSessao((estadoAtual) => ({
      ...estadoAtual,
      nome: dadosPessoa.nome || usuarioPadrao.nome,
    }))
  }

  function adicionarReceita(receita) {
    setRefeicoesPlano((estadoAtual) => [...estadoAtual, criarItemPlano(receita)])
  }

  function adicionarReceitaPersonalizada() {
    setRefeicoesPlano((estadoAtual) => [
      ...estadoAtual,
      criarItemPlano({
        nome: 'Refeicao personalizada',
        categoria: 'Lanche',
        descricao: 'Personalize os nomes e os macros do seu jeito.',
        calorias: 0,
        proteinas: 0,
        carboidratos: 0,
        gorduras: 0,
        quantidade: 1,
      }),
    ])
  }

  function atualizarRefeicao(idPlano, campo, valor) {
    setRefeicoesPlano((estadoAtual) =>
      estadoAtual.map((refeicao) =>
        refeicao.idPlano === idPlano ? { ...refeicao, [campo]: valor } : refeicao,
      ),
    )
  }

  function removerRefeicao(idPlano) {
    setRefeicoesPlano((estadoAtual) =>
      estadoAtual.filter((refeicao) => refeicao.idPlano !== idPlano),
    )
  }

  function alternarRefeicaoDia(refeicaoDia) {
    setRefeicoesConcluidas((estadoAtual) =>
      estadoAtual.includes(refeicaoDia)
        ? estadoAtual.filter((item) => item !== refeicaoDia)
        : [...estadoAtual, refeicaoDia],
    )
  }

  function registrarHoje() {
    const hoje = obterDataLocal()

    if (ultimoRegistro === hoje) {
      setMensagemRegistro('O registro de hoje ja foi salvo. Seu streak continua protegido.')
      return
    }

    if (refeicoesPlano.length === 0) {
      setMensagemRegistro('Adicione pelo menos uma refeicao ao plano antes de registrar o dia.')
      return
    }

    const distancia = diferencaDias(ultimoRegistro, hoje)
    const novoStreak = distancia === 1 ? streakAtual + 1 : 1

    setStreakAtual(novoStreak)
    setUltimoRegistro(hoje)
    setHistoricoRegistro((estadoAtual) =>
      [hoje, ...estadoAtual.filter((data) => data !== hoje)].slice(0, 14),
    )
    setMensagemRegistro(`Dia registrado com sucesso. Seu streak agora esta em ${novoStreak} dias.`)
  }

  function limparPainelDia() {
    setAguaAtual(0)
    setRefeicoesConcluidas([])
    setAnotacoes('')
    setMensagemRegistro('Painel diario limpo para um novo acompanhamento.')
  }

  return (
    <Routes>
      <Route path="/" element={<InicioPagina sessao={sessao} streakAtual={streakAtual} />} />
      <Route path="/login" element={<LoginPagina sessao={sessao} onLogin={fazerLogin} />} />

      <Route
        path="/"
        element={
          <RotasProtegidas sessao={sessao} perfilConfigurado={perfilConfigurado}>
            <LayoutApp sessao={sessao} streakAtual={streakAtual} onLogout={fazerLogout} />
          </RotasProtegidas>
        }
      >
        <Route
          path="painel"
          element={
            <PainelPagina
              sessao={sessao}
              tipoDieta={tipoDieta}
              dadosPessoa={dadosPessoa}
              resumoPlano={resumoPlano}
              totaisConsumidos={totaisConsumidos}
              aguaAtual={aguaAtual}
              refeicoesConcluidas={refeicoesConcluidas}
              anotacoes={anotacoes}
              streakAtual={streakAtual}
              ultimoRegistro={ultimoRegistro}
              historicoRegistro={historicoRegistro}
              mensagemRegistro={mensagemRegistro}
              onRegistrarHoje={registrarHoje}
              onAlternarRefeicaoDia={alternarRefeicaoDia}
              onSetAnotacoes={setAnotacoes}
              onSetAguaAtual={setAguaAtual}
              onLimparPainelDia={limparPainelDia}
            />
          }
        />
        <Route
          path="perfil"
          element={
            <PerfilPagina
              tipoDieta={tipoDieta}
              dadosPessoa={dadosPessoa}
              resumoPlano={resumoPlano}
              onSelecionarDieta={selecionarDieta}
              onAtualizarDadosPessoa={atualizarDadosPessoa}
              onAtualizarResumoPlano={atualizarResumoPlano}
              onSalvarPerfil={salvarPerfil}
            />
          }
        />
        <Route
          path="receitas"
          element={
            <ReceitasPagina
              receitas={receitasIniciais}
              refeicoesPlano={refeicoesPlano}
              onAdicionarReceita={adicionarReceita}
              onAdicionarReceitaPersonalizada={adicionarReceitaPersonalizada}
              onAtualizarRefeicao={atualizarRefeicao}
              onRemoverRefeicao={removerRefeicao}
            />
          }
        />
      </Route>

      <Route path="*" element={<Navigate to={sessao.logado ? '/painel' : '/'} replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppInterno />
    </BrowserRouter>
  )
}

export default App
