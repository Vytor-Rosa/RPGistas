
import { Link, useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./Campaign.css";

const campaigns = [
  {
    id: 1,
    name: "A Maldição de Valdária",
    system: "Tormenta 20",
    master: "Jogador 01",
    status: "Em andamento",
    description:
      "Uma antiga maldição desperta nas terras esquecidas de Valdária. Heróis são convocados para investigar os acontecimentos e descobrir o que se esconde nas sombras.",
    image: "/images/valdaria.jpg",
    players: [
      { id: 1, name: "Thorin", class: "Guerreiro", image: "/images/goblin.png" },
      { id: 2, name: "Morgana", class: "Arcanista", image: "/images/goblin.png" },
      { id: 3, name: "Alastor", class: "Clérigo", image: "/images/goblin.png" }
    ],
    sessions: [
      {
        id: 1,
        title: "O início da jornada",
        date: "12/12/2026",
        description: "O grupo se encontra na entrada da cidade de Valdária."
      },
      {
        id: 2,
        title: "Sombras na floresta",
        date: "19/12/2026",
        description: "Os aventureiros encontram vestígios de uma antiga presença."
      }
    ]
  }
];

function Campaign() {
  const navigate:any = useNavigate();
  const { id } = useParams();

  const campaign = campaigns.find(
    (item) => item.id === Number(id)
  );

  if (!campaign) {
    return (
      <main className="campaign-not-found">
        <h1>CAMPANHA NÃO ENCONTRADA</h1>
        <Link to="/campaigns">VOLTAR PARA CAMPANHAS</Link>
      </main>
    );
  }

  return (
    <main className="campaign-detail">

      <Link to="/campaigns" className="campaign-back">
        ← VOLTAR PARA CAMPANHAS
      </Link>

      <header className="campaign-hero">
        <img src={campaign.image} alt={campaign.name} />

        <div className="campaign-hero-overlay">
          <span>{campaign.system}</span>
          <h1>{campaign.name}</h1>
          <p>Mestre: {campaign.master}</p>
          <span className="detail-status">
            {campaign.status}
          </span>
        </div>
      </header>

      <section className="campaign-description">
        <span className="section-label">A AVENTURA</span>
        <h2>Sobre a campanha</h2>
        <p>{campaign.description}</p>
      </section>

      <section className="campaign-section">
        <div className="section-heading">
          <div>
            <span className="section-label">OS AVENTUREIROS</span>
            <h2>Participantes</h2>
          </div>
          <span>{campaign.players.length} jogadores</span>
        </div>

        <div className="campaign-players">
          {campaign.players.map((player) => (
            <article className="player-card" key={player.id}>
              <img src={player.image} alt={player.name} />
              <h3>{player.name}</h3>
              <span>{player.class}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="campaign-section">
        <div className="section-heading">
          <div>
            <span className="section-label">REGISTROS</span>
            <h2>Diário de campanha</h2>
          </div>
          <button onClick={() => navigate("/texteditor")} className="campaign-action">
            + NOVA SESSÃO
          </button>
        </div>

        <div className="campaign-sessions">
          {campaign.sessions.map((session) => (
            <article className="session-card" key={session.id}>
              <span>{session.date}</span>
              <h3>{session.title}</h3>
              <p>{session.description}</p>
            </article>
          ))}
        </div>
      </section>

    </main>
  );
}

export default Campaign;
