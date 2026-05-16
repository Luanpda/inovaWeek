export function IndicadorStreak({ streakAtual, limite = 7 }) {
  const diasAtivos = Math.min(streakAtual, limite)

  return (
    <div className="indicador-streak">
      <div className="trilha-dias">
        {Array.from({ length: limite }).map((_, indice) => (
          <span
            key={indice}
            className={`dia-streak ${indice < diasAtivos ? 'ativo' : ''}`}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="texto-streak">
        <strong>{streakAtual} dias em sequencia</strong>
        <span>Marque suas refeicoes para manter a trilha verde crescendo.</span>
      </div>
    </div>
  )
}
