import { receitasIniciais } from '../dados/receitas'
import { dadosPessoaPadrao, resumoLivrePadrao } from '../dados/planos'
import { calcularPlanoBase, obterSugestoesReceitas } from './dieta'

export const chaveStorage = 'dietapp_estado_v2'
export const chaveSessao = 'dietapp_sessao_v1'

export function obterDataLocal(data = new Date()) {
  const ano = data.getFullYear()
  const mes = String(data.getMonth() + 1).padStart(2, '0')
  const dia = String(data.getDate()).padStart(2, '0')

  return `${ano}-${mes}-${dia}`
}

export function diferencaDias(dataAnterior, dataAtual) {
  if (!dataAnterior || !dataAtual) {
    return 0
  }

  const anterior = new Date(`${dataAnterior}T00:00:00`)
  const atual = new Date(`${dataAtual}T00:00:00`)
  const umDia = 1000 * 60 * 60 * 24

  return Math.round((atual - anterior) / umDia)
}

export function gerarId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
}

export function criarItemPlano(receita) {
  return {
    idPlano: receita.idPlano || gerarId(),
    nome: receita.nome || 'Nova refeicao',
    categoria: receita.categoria || 'Lanche',
    descricao: receita.descricao || 'Edite esta refeicao como quiser.',
    calorias: receita.calorias ?? 0,
    proteinas: receita.proteinas ?? 0,
    carboidratos: receita.carboidratos ?? 0,
    gorduras: receita.gorduras ?? 0,
    quantidade: receita.quantidade ?? 1,
  }
}

export function criarEstadoPadrao() {
  return {
    tipoDieta: 'ganho',
    dadosPessoa: dadosPessoaPadrao,
    resumoPlano: calcularPlanoBase(dadosPessoaPadrao, 'ganho'),
    refeicoesPlano: obterSugestoesReceitas('ganho', receitasIniciais).map((receita) =>
      criarItemPlano(receita),
    ),
    aguaAtual: 0,
    refeicoesConcluidas: [],
    anotacoes: '',
    streakAtual: 0,
    ultimoRegistro: '',
    historicoRegistro: [],
    dataPainel: obterDataLocal(),
    perfilConfigurado: false,
  }
}

export function carregarEstadoInicial() {
  const hoje = obterDataLocal()
  const estadoPadrao = criarEstadoPadrao()

  if (typeof window === 'undefined') {
    return estadoPadrao
  }

  try {
    const textoSalvo = window.localStorage.getItem(chaveStorage)

    if (!textoSalvo) {
      return estadoPadrao
    }

    const dadosSalvos = JSON.parse(textoSalvo)
    const tipoDieta = dadosSalvos.tipoDieta || 'ganho'
    const dadosPessoa = { ...dadosPessoaPadrao, ...dadosSalvos.dadosPessoa }
    const resumoPlano =
      tipoDieta === 'livre'
        ? { ...resumoLivrePadrao, ...dadosSalvos.resumoPlano }
        : { ...calcularPlanoBase(dadosPessoa, tipoDieta), ...dadosSalvos.resumoPlano }
    const mesmoDia = (dadosSalvos.dataPainel || hoje) === hoje

    return {
      ...estadoPadrao,
      tipoDieta,
      dadosPessoa,
      resumoPlano,
      refeicoesPlano:
        Array.isArray(dadosSalvos.refeicoesPlano) && dadosSalvos.refeicoesPlano.length > 0
          ? dadosSalvos.refeicoesPlano.map((receita) => criarItemPlano(receita))
          : estadoPadrao.refeicoesPlano,
      aguaAtual: mesmoDia ? dadosSalvos.aguaAtual || 0 : 0,
      refeicoesConcluidas: mesmoDia ? dadosSalvos.refeicoesConcluidas || [] : [],
      anotacoes: mesmoDia ? dadosSalvos.anotacoes || '' : '',
      streakAtual: dadosSalvos.streakAtual || 0,
      ultimoRegistro: dadosSalvos.ultimoRegistro || '',
      historicoRegistro: dadosSalvos.historicoRegistro || [],
      dataPainel: hoje,
      perfilConfigurado: Boolean(dadosSalvos.perfilConfigurado),
    }
  } catch {
    return estadoPadrao
  }
}

export function carregarSessaoInicial() {
  if (typeof window === 'undefined') {
    return { logado: false, email: '', nome: '' }
  }

  try {
    const textoSalvo = window.localStorage.getItem(chaveSessao)

    if (!textoSalvo) {
      return { logado: false, email: '', nome: '' }
    }

    return JSON.parse(textoSalvo)
  } catch {
    return { logado: false, email: '', nome: '' }
  }
}

export function formatarNumero(valor, casasDecimais = 0) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: casasDecimais,
    maximumFractionDigits: casasDecimais,
  }).format(Number(valor) || 0)
}
