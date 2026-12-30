
import { Link } from "react-router-dom";
import "./Campaigns.css";
import campaigns from "./CampaingsCode";
import { useNavigate } from "react-router-dom";

function Campaigns() {

  const navigate = useNavigate();

  return (
    <main className="campaigns-page">

      <header className="campaigns-header">
        <div>
          <span className="section-label">SEU UNIVERSO</span>
          <h1>Campanhas</h1>
          <p>Suas aventuras começam aqui.</p>
        </div>

        <button onClick={() => navigate("/campaigns/create")} className="create-campaign">
          + NOVA CAMPANHA
        </button>
      </header>

      <section className="campaigns-grid">

        {campaigns.map((campaign) => (
          <Link
            to={`/campaigns/${campaign.id}`}
            key={campaign.id}
            className="campaign-card"
          >
            <article>

              <img
                src={campaign.image}
                alt={campaign.name}
                className="campaign-image"
              />

              <div className="campaign-overlay">

                <span className="campaign-system">
                  {campaign.system}
                </span>

                <h2>{campaign.name}</h2>

                <div className="campaign-info">
                  <span>Mestre: {campaign.master}</span>
                  <span>{campaign.players} jogadores</span>
                </div>

                <span className={`campaign-status ${
                  campaign.status === "Em andamento"
                    ? "active"
                    : "paused"
                }`}>
                  {campaign.status}
                </span>

                <span className="campaign-access">
                  VISUALIZAR CAMPANHA ↗
                </span>

              </div>
            </article>
          </Link>
        ))}

      </section>
    </main>
  );
}

export default Campaigns;
