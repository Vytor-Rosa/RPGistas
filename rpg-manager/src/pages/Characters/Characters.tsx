import characters from "./CharactersCode";
import "./Characters.css"
import { Link, useNavigate } from "react-router-dom"; 

function Characters() {
  const navigate = useNavigate();

  return (
    <main className="characters-page">

      <header className="characters-header">
        <span className="eyebrow">
          ✦ RPGISTAS / YOUR CHARACTERS ✦
        </span>

        <h1>
          MINHAS <span>FICHAS.</span>
        </h1>

        <p>
          Todos os seus personagens reunidos em um só lugar.
        </p>
      </header>

      <section className="characters-content">

        <div className="characters-toolbar">
          <span>01 / SEUS PERSONAGENS</span>
          <span>{characters.length} PERSONAGENS</span>
        </div>

        <div className="characters-grid">

          {characters.map((character) => (
            <Link
              to={`/characters/${character.id}`}
              key={character.id}
            >
              <article className="character-card">
                <img
                  src={character.image}
                  alt={character.name}
                  className="character-image"
                />

                <div className="character-overlay">
                  <span className="character-system">
                    {character.system}
                  </span>

                  <h2>{character.name}</h2>

                  <span className="character-access">
                    VISUALIZAR FICHA ↗
                  </span>
                </div>
              </article>
            </Link>
          ))}

        </div>
      </section>

        <button onClick={() => navigate("/characters/create")} className="create-character">
          + NOVA FICHA
        </button>

    </main>
  );
}

export default Characters;