import { formatarNumero } from '../utils/estado'

export function BarraProgresso({ titulo, atual, meta, unidade }) {
  const valorAtual = Number(atual) || 0
  const valorMeta = Number(meta) || 0
  const porcentagem = valorMeta > 0 ? Math.min(100, (valorAtual / valorMeta) * 100) : 0
  const casasDecimais = unidade === 'L' ? 1 : 0

  return (
    <div className="bloco-progresso">
      <div className="linha-progresso">
        <strong>{titulo}</strong>
        <span>
          {formatarNumero(valorAtual, casasDecimais)} / {formatarNumero(valorMeta, casasDecimais)}{' '}
          {unidade}
        </span>
      </div>
      <div className="trilha-progresso">
        <div className="preenchimento-progresso" style={{ width: `${porcentagem}%` }} />
      </div>
    </div>
  )
}
