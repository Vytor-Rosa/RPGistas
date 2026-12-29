
import { useParams, Link } from "react-router-dom";
import goblin from "../../assets/goblin.png";
import "./Character.css";

const characters = [
  {
    id: "1",
    name: "Alastor",
    player: "Jogador 01",
    system: "Ordem Paranormal",
    class: "Ocultista",
    level: "NEX 45%",
    origin: "Acadêmico",
    age: "28 anos",
    image: goblin,
    description:
      "Um investigador fascinado pelos mistérios do outro lado.",
    attributes: [
      { name: "AGI", value: 2 },
      { name: "FOR", value: 1 },
      { name: "INT", value: 4 },
      { name: "PRE", value: 3 },
      { name: "VIG", value: 2 },
    ],
  },
  {
    id: "2",
    name: "Thorin",
    player: "Jogador 02",
    system: "Tormenta 20",
    class: "Guerreiro",
    level: "Nível 5",
    origin: "Soldado",
    age: "45 anos",
    image: goblin,
    description: "Um guerreiro experiente.",
    attributes: [
      { name: "FOR", value: 4 },
      { name: "DES", value: 2 },
      { name: "CON", value: 3 },
      { name: "INT", value: 1 },
      { name: "SAB", value: 2 },
      { name: "CAR", value: 1 },
    ],
  },
];

function Character() {
  const { id } = useParams();

  const character = characters.find(
    (item) => item.id === id
  );

  if (!character) {
    return (
      <main className="character-not-found">
        <h1>PERSONAGEM NÃO ENCONTRADO</h1>
        <Link to="/characters">VOLTAR ÀS FICHAS</Link>
      </main>
    );
  }

  return (
    <main className="character-page">

      <Link to="/characters" className="character-back">
        ← VOLTAR ÀS FICHAS
      </Link>

      <section className="character-profile">

        <div className="character-portrait">
          <img src={character.image} alt={character.name} />
        </div>

        <div className="character-identity">

          <span className="eyebrow">
            ✦ RPGISTAS / CHARACTER DOSSIER ✦
          </span>

          <span className="character-system-label">
            {character.system}
          </span>

          <h1>{character.name}</h1>

          <p>{character.description}</p>

          <div className="character-info">
            <div>
              <span>JOGADOR</span>
              <strong>{character.player}</strong>
            </div>

            <div>
              <span>CLASSE</span>
              <strong>{character.class}</strong>
            </div>

            <div>
              <span>ORIGEM</span>
              <strong>{character.origin}</strong>
            </div>

            <div>
              <span>IDADE</span>
              <strong>{character.age}</strong>
            </div>

            <div>
              <span>PROGRESSÃO</span>
              <strong>{character.level}</strong>
            </div>
          </div>

        </div>
      </section>

      <section className="character-attributes">

        <div className="section-heading">
          <span>01 / CHARACTER STATUS</span>
          <h2>ATRIBUTOS.</h2>
        </div>

        <div className="attributes-grid">
          {character.attributes.map((attribute) => (
            <div className="attribute-card" key={attribute.name}>
              <span>{attribute.name}</span>
              <strong>{attribute.value}</strong>
            </div>
          ))}
        </div>

      </section>

    </main>
  );
}

export default Character;
