
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import goblin from "../../assets/goblin.png";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (form.password.length < 8) {
      alert("A senha precisa ter pelo menos 8 caracteres.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("As senhas não coincidem.");
      return;
    }

    handleRegister(form.name, form.email, form.password);

    // Cadastro será conectado ao Firebase posteriormente.
    navigate("/login");
  }

  return (
    <main className="register-page">

    <Link to="/login" className="login-back">
        ← VOLTAR AO LOGIN
    </Link>


      <div className="register-image">
        <img src={goblin} alt="Mascote RPGistas" />
      </div>

      <div className="register-container">

        <div className="register-header">
          <h1>CRIAR CONTA</h1>
          <p>Prepare-se para novas aventuras.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <h2>Informações pessoais</h2>

          <label>
            Nome de exibição
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Como deseja ser chamado?"
              required
            />
          </label>

          <label>
            E-mail
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="seuemail@exemplo.com"
              required
            />
          </label>

          <h2>Segurança</h2>

          <label>
            Senha
            <div className="register-password">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Mínimo de 8 caracteres"
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "OCULTAR" : "MOSTRAR"}
              </button>
            </div>
          </label>

          <label>
            Confirmar senha
            <div className="register-password">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Digite sua senha novamente"
                required
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? "OCULTAR" : "MOSTRAR"}
              </button>
            </div>
          </label>

          <button type="submit" className="register-button">
            CRIAR CONTA
          </button>

        </form>

        <p className="register-login">
          Já possui uma conta? <Link to="/login">Entrar</Link>
        </p>

      </div>
    </main>
  );
}

async function handleRegister(name: string, email: string, password: string) {
  console.log("Registering user:", { name, email, password });
  try {
    const response = await fetch("http://localhost:3000/api/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: name,
        email: email,
        password: password,
        emailVerified: false,
        bio: "",
        photoURL: ""
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    console.log(data);
  } catch (error) {
    console.error("Error creating user:", error);
  }
}

export default Register;
