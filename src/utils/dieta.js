export function calcularPlanoBase(dadosPessoa, tipoDieta) {
  const peso = Number(dadosPessoa.peso) || 70
  const altura = Number(dadosPessoa.altura) || 170
  const idade = Number(dadosPessoa.idade) || 28
  const atividade = Number(dadosPessoa.atividade) || 1.55
  const sexo = dadosPessoa.sexo || 'masculino'

  const tmb =
    sexo === 'feminino'
      ? 10 * peso + 6.25 * altura - 5 * idade - 161
      : 10 * peso + 6.25 * altura - 5 * idade + 5

  let calorias = tmb * atividade
  let proteinas = peso * 2
  let gorduras = peso * 0.85

  if (tipoDieta === 'ganho') {
    calorias += 320
    proteinas = peso * 2.1
    gorduras = peso * 0.95
  }

  if (tipoDieta === 'emagrecimento') {
    calorias -= 420
    proteinas = peso * 1.9
    gorduras = peso * 0.75
  }

  const carboidratos = (calorias - proteinas * 4 - gorduras * 9) / 4

  return {
    calorias: Math.max(1200, Math.round(calorias)),
    proteinas: Math.max(90, Math.round(proteinas)),
    carboidratos: Math.max(80, Math.round(carboidratos)),
    gorduras: Math.max(35, Math.round(gorduras)),
  }
}

export function obterSugestoesReceitas(tipoDieta, receitas) {
  const receitasCompativeis = receitas.filter((receita) =>
    receita.objetivos.includes(tipoDieta),
  )

  if (receitasCompativeis.length >= 4) {
    return receitasCompativeis.slice(0, 4)
  }

  return receitas.slice(0, 4)
}
