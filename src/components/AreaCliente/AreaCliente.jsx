
import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";

import {
  UserOutlined,
  LockOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  ArrowRightOutlined,
  ExperimentOutlined,
  SafetyCertificateOutlined,
  UserAddOutlined,
} from "@ant-design/icons";

import "./AreaCliente.css";

const DEMO_USER = "demo";
const DEMO_PASSWORD = "encanto123";

const AreaCliente = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Cria uma sessão exclusivamente demonstrativa.
  function createDemoSession() {
    const session = {
      id: "encanto-demo",
      name: "Cliente Demonstração",
      username: DEMO_USER,
      simulated: true,
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(
        "encanto_session",
        JSON.stringify(session)
      );

      navigate("/area_do_cliente/painel", {
        replace: true,
      });
    } catch {
      setError(
        "Não foi possível iniciar a sessão neste navegador."
      );
    }
  }

  // Valida as credenciais demonstrativas.
  function handleLogin(event) {
    event.preventDefault();

    setError("");

    if (
      username.trim().toLowerCase() !== DEMO_USER ||
      password !== DEMO_PASSWORD
    ) {
      setError(
        "Usuário ou senha incorretos. Utilize as credenciais de demonstração."
      );

      return;
    }

    createDemoSession();
  }

  // Preenche automaticamente as credenciais.
  function fillDemoCredentials() {
    setUsername(DEMO_USER);
    setPassword(DEMO_PASSWORD);
    setError("");
  }

  function toRegister() {
    navigate("/area_do_cliente/cadastro");
  }

  // Verifica se já existe uma sessão demonstrativa.
  function hasSession() {
    try {
      const session = JSON.parse(
        sessionStorage.getItem("encanto_session")
      );

      return (
        session?.id === "encanto-demo" &&
        session?.simulated === true
      );
    } catch {
      return false;
    }
  }

  if (hasSession()) {
    return (
      <Navigate
        to="/area_do_cliente/painel"
        replace
      />
    );
  }

  return (
    <div
      className="content"
      id="container-client"
    >

      <div className="client-login-overlay">

        <div className="client-login-card">

          {/* Cabeçalho */}

          <div className="client-login-header">

            <div className="client-login-avatar">
              <UserOutlined />
            </div>

            <h1>Área do Cliente</h1>

            <p>
              Acesse sua conta e acompanhe seus pedidos.
            </p>

          </div>

          {/* Formulário */}

          <form
            className="client-login-form"
            onSubmit={handleLogin}
            autoComplete="off"
          >

            <div className="client-login-field">

              <label htmlFor="client-username">
                Usuário
              </label>

              <div className="client-login-input">

                <UserOutlined />

                <input
                  id="client-username"
                  type="text"
                  placeholder="Informe seu usuário"
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value);
                    setError("");
                  }}
                  required
                />

              </div>

            </div>

            <div className="client-login-field">

              <label htmlFor="client-password">
                Senha
              </label>

              <div className="client-login-input">

                <LockOutlined />

                <input
                  id="client-password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Informe sua senha"
                  value={password}
                  autoComplete="off"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  required
                />

                <button
                  type="button"
                  className="client-password-toggle"
                  aria-label={
                    showPassword
                      ? "Ocultar senha"
                      : "Mostrar senha"
                  }
                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
                  }
                >

                  {showPassword ? (
                    <EyeInvisibleOutlined />
                  ) : (
                    <EyeOutlined />
                  )}

                </button>

              </div>

            </div>

            {error && (

              <div
                className="client-login-error"
                role="alert"
              >
                {error}
              </div>

            )}

            <button
              type="submit"
              className="client-login-button"
            >

              Entrar

              <ArrowRightOutlined />

            </button>

            <button
              type="button"
              className="client-register-button"
              onClick={toRegister}
            >

              <UserAddOutlined />

              Criar minha conta

            </button>

          </form>

          {/* Acesso demonstrativo */}

          <div className="client-login-divider">

            <span>ou</span>

          </div>

          <section className="client-demo-access">

            <h2>
              <ExperimentOutlined />
              Acesso demonstrativo
            </h2>

            <p>
              Explore as funcionalidades da Área do
              Cliente sem precisar criar uma conta.
            </p>

            <button
              type="button"
              className="client-demo-button"
              onClick={createDemoSession}
            >

              Acessar como cliente teste

              <ArrowRightOutlined />

            </button>

            <button
              type="button"
              className="client-fill-button"
              onClick={fillDemoCredentials}
            >

              Preencher credenciais de teste

            </button>

          </section>

          {/* Aviso de segurança */}

          <div className="client-login-notice">

            <SafetyCertificateOutlined />

            <p>
              Projeto demonstrativo. Não utilize
              informações pessoais ou senhas reais.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AreaCliente;
