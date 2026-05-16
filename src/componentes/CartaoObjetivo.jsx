export function CartaoObjetivo({ id, titulo, descricao, ativo, onClick }) {
  return (
    <button
      type="button"
      className={`cartao-objetivo ${ativo ? 'ativo' : ''}`}
      onClick={() => onClick(id)}
    >
      <span className="selo-objetivo">{ativo ? 'Selecionado' : 'Escolher'}</span>
      <strong>{titulo}</strong>
      <p>{descricao}</p>
    </button>
  )
}
