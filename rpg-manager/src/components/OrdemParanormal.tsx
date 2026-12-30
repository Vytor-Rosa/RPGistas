
function OrdemParanormal() {
  const attributes = [
    "Agilidade",
    "Força",
    "Intelecto",
    "Presença",
    "Vigor",
  ];

  return (
    <div className="ordem-form">

      <h2>Ordem Paranormal</h2>

      <label>
        Origem
        <input type="text" placeholder="Ex: Acadêmico, Criminoso..." />
      </label>

      <label>
        Classe
        <input type="text" placeholder="Ex: Combatente, Especialista..." />
      </label>

      <label>
        Trilha
        <input type="text" placeholder="Trilha do personagem..." />
      </label>

      <h2>Características</h2>

      <div className="ordem-characteristics">
        <label>
          NEX (%)
          <input type="number" min="0" max="99" placeholder="5" />
        </label>

        <label>
          Patente
          <input type="text" placeholder="Recruta" />
        </label>

        <label>
          PV atual
          <input type="number" min="0" placeholder="0" />
        </label>

        <label>
          PE atual
          <input type="number" min="0" placeholder="0" />
        </label>

        <label>
          Sanidade atual
          <input type="number" min="0" placeholder="0" />
        </label>
      </div>

      <h2>Atributos</h2>

      <div className="ordem-attributes">
        {attributes.map((attribute) => (
          <label key={attribute}>
            {attribute}
            <input
              type="number"
              min="0"
              max="5"
              defaultValue={1}
            />
          </label>
        ))}
      </div>

      <h2>Informações complementares</h2>

      <label>
        História do personagem
        <textarea
          rows={5}
          placeholder="Conte a história do personagem..."
        />
      </label>

      <label>
        Aparência
        <textarea
          rows={3}
          placeholder="Descreva a aparência do personagem..."
        />
      </label>

      <label>
        Personalidade
        <textarea
          rows={3}
          placeholder="Descreva a personalidade do personagem..."
        />
      </label>

    </div>
  );
}

export default OrdemParanormal;
