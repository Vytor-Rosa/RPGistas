function Tormenta20(){
    return(
    <div className="system-fields">

    <h3>Tormenta 20</h3>

    {/* IDENTIFICAÇÃO */}
    <div className="form-group">
        <label>Raça</label>
        <input type="text" placeholder="Ex: Humano, Elfo, Anão..." />
    </div>

    <div className="form-group">
        <label>Classe</label>
        <input type="text" placeholder="Ex: Guerreiro, Arcanista..." />
    </div>

    <div className="form-group">
        <label>Origem</label>
        <input type="text" placeholder="Origem do personagem..." />
    </div>

    <div className="form-group">
        <label>Divindade</label>
        <input type="text" placeholder="Divindade do personagem..." />
    </div>

    {/* CARACTERÍSTICAS */}
    <h3>Características</h3>

    <div className="form-grid">

        <div className="form-group">
        <label>Nível</label>
        <input type="number" min="1" max="20" />
        </div>

        <div className="form-group">
        <label>Experiência</label>
        <input type="number" min="0" />
        </div>

        <div className="form-group">
        <label>PV atual</label>
        <input type="number" min="0" />
        </div>

        <div className="form-group">
        <label>PM atual</label>
        <input type="number" min="0" />
        </div>

    </div>

    {/* ATRIBUTOS */}
    <h3>Atributos</h3>

    <div className="attribute-grid">

        {["Força", "Destreza", "Constituição", "Inteligência", "Sabedoria", "Carisma"].slice(0, 5).map((attribute) => (
        <div className="form-group" key={attribute}>
            <label>{attribute}</label>
            <input type="number" min="-5" max="20" defaultValue={0} />
        </div>
        ))}

    </div>

    {/* INFORMAÇÕES COMPLEMENTARES */}
    <h3>Informações complementares</h3>

    <div className="form-group">
        <label>História do personagem</label>
        <textarea rows={5} placeholder="Conte a história do personagem..." />
    </div>

    <div className="form-group">
        <label>Características físicas e personalidade</label>
        <textarea rows={4} placeholder="Descreva seu personagem..." />
    </div>

    </div>
)}

export default Tormenta20;