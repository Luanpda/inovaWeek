export function MarcaLogo({
  tamanho = 'media',
  texto = 'VivaDieta',
  subtitulo = 'Controle alimentar com clareza todos os dias',
  compacta = false,
}) {
  return (
    <div className={`marca-logo marca-${tamanho} ${compacta ? 'compacta' : ''}`}>
      <img src="/logo-placeholder.png" alt="Logo do app VivaDieta" />
      <div>
        <strong>{texto}</strong>
        {!compacta && <span>{subtitulo}</span>}
      </div>
    </div>
  )
}
