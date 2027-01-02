import "../../App.css";
import goblin from "../../assets/goblin.png";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="page">
      <header className="navbar">
        <a href="#" className="logo">
          RPG<span>istas</span>
          <small>RPG + Racistas</small>
        </a>

        <nav>
          <Link to="/">INÍCIO</Link>
          <Link to="../../characters">MINHAS FICHAS</Link>
          <Link to="../../campaigns">CAMPANHAS</Link>
          <Link to="../../login">ENTRAR</Link>
        </nav>

        {/* <a href="/login" className="login-button">
          ENTRAR ↗
        </a> */}

        <div className="user-welcome">
          {/* <div className="user-avatar">
            <span>V</span>
          </div> */}

          <span>Bem-vindo, Vytor!</span>
        </div>

      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow">✦ RPG da RAPAZIADA ✦</span>
          <h1>
            MAIS
            <br />
            FÁCIL
            <br />
            <span>QUE O DRIVE</span>
          </h1>
          <p>
            A ideia aqui é substituir o drive
            e o CRIS e começar a usar uma página
            que seja só nossa.
          </p>
          <a href="#fichas" className="primary-button">
            EXPLORAR MINHAS FICHAS ↗
          </a>
        </div>

        <div className="hero-art">
          <div className="rune rune-one">ᛟ</div>
          <div className="rune rune-three">†</div>
          <div className="art">
            <img src={goblin} alt="Goblin RPGistas" />
        </div>
        </div>

        <span className="hero-decoration">✳</span>
      </section>

      <section className="dashboard" id="fichas">
        <div className="section-heading">
          <span>01 / YOUR ADVENTURES</span>
          <span>✦</span>
        </div>

        <div className="dashboard-grid">
          <div className="feature-card">
            <div className="card-art">
              <span className="card-rune">ᛟ</span>
              <div className="card-message">
                <span>YOUR CHARACTERS</span>
                <h2>SEUS<br />HERÓIS.</h2>
              </div>
              <span className="card-decoration">✳</span>
            </div>
            <div className="card-footer">
              <span>GERENCIE SUAS FICHAS</span>
              <a href="#sistemas">EXPLORAR ↗</a>
            </div>
          </div>

          <aside className="side-card" id="campanhas">
            <span className="side-icon">✦</span>
            <span>CAMPAIGNS</span>
            <h2>SUAS<br />CAMPANHAS</h2>
            <p>
              Reúna seus companheiros e organize
              suas aventuras.
            </p>
            <a href="#sistemas">ACESSAR ↗</a>
          </aside>
        </div>
      </section>

      <section className="systems" id="sistemas">
        <div className="system-decoration">✳</div>
        <span className="eyebrow">02 / CHOOSE YOUR DESTINY</span>
        <h2>
          QUAL SERÁ SUA
          <br />
          <span>PRÓXIMA AVENTURA?</span>
        </h2>

        <div className="system-list">
          <a href="#fichas" className="system-item">
            <span>01</span>
            <strong>TORMENTA 20</strong>
            <span>FANTASIA / RPG</span>
            <span>↗</span>
          </a>
          <a href="#fichas" className="system-item">
            <span>02</span>
            <strong>ORDEM PARANORMAL</strong>
            <span>INVESTIGAÇÃO / HORROR</span>
            <span>↗</span>
          </a>
        </div>
        <span className="systems-footer">TALVEZ ALGUM DIA TENHA MAIS SISTEMA...</span>
      </section>

      <footer>
        <a href="#" className="logo">RPG<span>istas</span></a>
        <span>pau no cu de quem tá lendo o rodapé.</span>
        <span>© 2026 RPGISTAS</span>
      </footer>
    </main>
  );
}

export default Home;