
import { useState } from "react";
import "./CharacterCreate.css";
import Tormenta20 from "../../components/Tormenta20"
import OrdemParanormal from "../../components/OrdemParanormal";

function CharacterCreate() {
  const [system, setSystem] = useState("tormenta");

  return (
    <main className="character-create">

      <header className="create-header">
        <span className="section-label">NOVO PERSONAGEM</span>
        <h1>Criar personagem</h1>
        <p>Prepare sua próxima aventura.</p>
      </header>

      <section className="create-section">

        <h2>Sistema de RPG</h2>

        <div className="system-selector">

          <button
            className={system === "tormenta" ? "selected" : ""}
            onClick={() => setSystem("tormenta")}
          >
            Tormenta 20
          </button>

          <button
            className={system === "ordem" ? "selected" : ""}
            onClick={() => setSystem("ordem")}
          >
            Ordem Paranormal
          </button>

        </div>

      </section>

      <section className="create-section">
        <h2>Informações básicas</h2>

        <div className="form-group">
          <label>Nome do personagem</label>
          <input
            type="text"
            placeholder="Digite o nome do personagem..."
          />
        </div>

        <div className="form-group">
          <label>Imagem do personagem</label>
          <input type="file" accept="image/*" />
        </div>
      </section>

      <section className="create-section">
        <h2>Ficha do personagem</h2>

        {system === "tormenta" ? (
          <div className="system-fields">
            <Tormenta20 />
          </div>
        ) : (
          <div className="system-fields">
            <OrdemParanormal />
          </div>
        )}

      </section>

      <button className="create-submit">
        CRIAR PERSONAGEM
      </button>

    </main>
  );
}

export default CharacterCreate;
