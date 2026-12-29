
import { Link } from "react-router-dom";
import { useState } from "react";
import goblin from "../../assets/goblin.png";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="login-page">

      <Link to="/" className="login-back">
        ← VOLTAR AO INÍCIO
      </Link>

      <div className="login-container">

        {/* LADO DA ILUSTRAÇÃO */}
        <section className="login-art">

          <div className="login-art-content">
            <span className="eyebrow">
              ✦ RPGISTAS / AUTHENTICATION ✦
            </span>

            <h1>
              SUA PRÓXIMA
              <br />
              <span>AVENTURA</span>
              <br />
              COMEÇA AQUI.
            </h1>

            <img
              src={goblin}
              alt="Goblin RPGistas"
              className="login-goblin"
            />

            <span className="login-art-caption">
              FIG. 001 — THE ADVENTURER
            </span>
          </div>

          <span className="login-rune rune-a">ᛟ</span>
          <span className="login-rune rune-b">✳</span>
          <span className="login-rune rune-c">†</span>

        </section>

        {/* LADO DO FORMULÁRIO */}
        <section className="login-form-section">

          <div className="login-brand">
            <h2>RPG<span>istas</span></h2>
            <small>YOUR ADVENTURE BEGINS</small>
          </div>

          <div className="login-heading">
            <span className="eyebrow">
              ✦ WELCOME BACK ✦
            </span>

            <h1>
              BEM-VINDO
              <br />
              DE VOLTA.
            </h1>

            <p>
              Entre na sua conta para continuar
              suas aventuras.
            </p>
          </div>

          <form
            className="login-form"
            onSubmit={(e) => {
              e.preventDefault();
              // Implementaremos a autenticação posteriormente.
            }}
          >

            <div className="form-group">
              <label htmlFor="email">E-MAIL</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="seuemail@exemplo.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">SENHA</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Digite sua senha"
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "OCULTAR" : "MOSTRAR"}
                </button>
              </div>
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Lembrar de mim</span>
              </label>

              <a href="#forgot-password">
                Esqueci minha senha
              </a>
            </div>

            <button type="submit" className="login-submit">
              ENTRAR ↗
            </button>

          </form>

          <div className="login-register">
            <span>AINDA NÃO TEM UMA CONTA?</span>
            <Link to="/register">CADASTRE-SE ↗</Link>
          </div>

          <div className="login-footer">
            <span>RPGISTAS © 2026</span>
            <span>ALL ADVENTURES RESERVED.</span>
          </div>

        </section>

      </div>
    </main>
  );
}

export default Login;
