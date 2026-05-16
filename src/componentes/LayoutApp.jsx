import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { MarcaLogo } from './MarcaLogo'

export function LayoutApp({ sessao, streakAtual, onLogout }) {
  const navigate = useNavigate()

  function sair() {
    onLogout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <header className="topo-app">
        <MarcaLogo compacta texto="VivaDieta" />

        <nav className="navegacao">
          <NavLink to="/painel">Painel</NavLink>
          <NavLink to="/perfil">Perfil</NavLink>
          <NavLink to="/receitas">Receitas</NavLink>
        </nav>

        <div className="acoes-topo">
          <div className="usuario-topo">
            <span className="legenda">Conectado</span>
            <strong>{sessao.nome}</strong>
            <small>Streak {streakAtual} dias</small>
          </div>
          <button type="button" className="botao-secundario pequeno" onClick={sair}>
            Sair
          </button>
        </div>
      </header>

      <main className="corpo-app">
        <Outlet />
      </main>

      <footer className="rodape-app">
        <MarcaLogo tamanho="pequena" compacta texto="VivaDieta" />
        <p>VivaDieta, rotina alimentar organizada com clareza.</p>
      </footer>
    </div>
  )
}
