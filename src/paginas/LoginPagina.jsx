import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { MarcaLogo } from '../componentes/MarcaLogo'
import { usuarioPadrao } from '../dados/usuario'

export function LoginPagina({ sessao, onLogin }) {
  const [email, setEmail] = useState(usuarioPadrao.email)
  const [senha, setSenha] = useState(usuarioPadrao.senha)
  const [erro, setErro] = useState('')

  if (sessao.logado) {
    return <Navigate to="/painel" replace />
  }

  function entrar(evento) {
    evento.preventDefault()

    const deuCerto = onLogin(email, senha)

    if (!deuCerto) {
      setErro('Login invalido. Use o acesso de demonstracao exibido na tela.')
      return
    }

    setErro('')
  }

  return (
    <div className="pagina-login">
      <section className="hero-login simples">
        <MarcaLogo
          texto="VivaDieta"
          subtitulo="Acesse seu plano alimentar e acompanhe sua evolucao"
        />

        <div className="bloco-texto">
          <span className="etiqueta">Login rapido</span>
          <h1>Entre e continue sua rotina de dieta sem complicacao.</h1>
          <p>
            O acesso esta basico para facilitar testes. Depois voce pode trocar por um sistema real
            sem baguncar a estrutura.
          </p>
        </div>

        <Link className="botao-texto" to="/">
          Voltar para a pagina inicial
        </Link>
      </section>

      <section className="cartao cartao-login">
        <div className="cabecalho-secao">
          <div>
            <span className="legenda">Acesso</span>
            <h2>Entrar</h2>
          </div>
        </div>

        <form className="formulario-login" onSubmit={entrar}>
          <label>
            Email
            <input type="email" value={email} onChange={(evento) => setEmail(evento.target.value)} />
          </label>

          <label>
            Senha
            <input type="password" value={senha} onChange={(evento) => setSenha(evento.target.value)} />
          </label>

          <button type="submit" className="botao-principal cheio">
            Entrar no app
          </button>
        </form>

        {erro && <p className="mensagem erro">{erro}</p>}

        <div className="credenciais">
          <strong>Acesso de demonstracao</strong>
          <span>Email: {usuarioPadrao.email}</span>
          <span>Senha: {usuarioPadrao.senha}</span>
        </div>
      </section>
    </div>
  )
}
