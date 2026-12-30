
import { useState } from "react";
import "./CampaignCreate.css";

function CampaignCreate() {
  const [system, setSystem] = useState("tormenta");
  const [status, setStatus] = useState("Planejamento");
  const [username, setUsername] = useState("");
  const [invitedPlayers, setInvitedPlayers] = useState<string[]>([]);

  function handleInvite() {
    const player = username.trim().replace(/^@/, "");

    if (!player || invitedPlayers.includes(player)) return;

    setInvitedPlayers([...invitedPlayers, player]);
    setUsername("");
  }

  function removeInvite(player: string) {
    setInvitedPlayers(invitedPlayers.filter((item) => item !== player));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    console.log({
      system,
      status,
      invitedPlayers,
    });
  }

  return (
    <main className="campaign-create">

      <header className="campaign-create-header">
        <h1>CRIAR CAMPANHA</h1>
        <p>Prepare uma nova aventura para seus jogadores.</p>
      </header>

      <form onSubmit={handleSubmit}>

        <section className="campaign-section">
          <h2>Identificação</h2>

          <label>
            Nome da campanha
            <input
              type="text"
              placeholder="Digite o nome da campanha..."
              required
            />
          </label>

          <label>
            Sistema de RPG
            <div className="system-selector">
              <button
                type="button"
                className={system === "tormenta" ? "selected" : ""}
                onClick={() => setSystem("tormenta")}
              >
                Tormenta 20
              </button>

              <button
                type="button"
                className={system === "ordem" ? "selected" : ""}
                onClick={() => setSystem("ordem")}
              >
                Ordem Paranormal
              </button>
            </div>
          </label>

          <label>
            Imagem de capa
            <input type="file" accept="image/*" />
          </label>
        </section>

        <section className="campaign-section">
          <h2>Informações da campanha</h2>

          <label>
            Descrição
            <textarea
              rows={5}
              placeholder="Conte um pouco sobre a aventura..."
            />
          </label>

          <label>
            Status inicial
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option>Planejamento</option>
              <option>Em andamento</option>
              <option>Finalizada</option>
            </select>
          </label>
        </section>

        <section className="campaign-section">
          <h2>Convide seus jogadores</h2>

          <p className="campaign-hint">
            Procure seus amigos pelo username cadastrado no RPGistas.
          </p>

          <div className="invite-input">
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="@username"
            />

            <button
              type="button"
              onClick={handleInvite}
              disabled={!username.trim()}
            >
              + Convidar
            </button>
          </div>

          <div className="invited-players">
            {invitedPlayers.map((player) => (
              <div className="invited-player" key={player}>
                <span>@{player}</span>

                <button
                  type="button"
                  onClick={() => removeInvite(player)}
                  aria-label={`Remover convite de ${player}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </section>

        <button type="submit" className="create-campaign-button">
          CRIAR CAMPANHA
        </button>

      </form>
    </main>
  );
}

export default CampaignCreate;
