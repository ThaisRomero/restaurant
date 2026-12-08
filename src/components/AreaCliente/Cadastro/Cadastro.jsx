
import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  ExperimentOutlined,
  UserAddOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import {
  defaultProfile,
  emptyProfile,
  saveProfile,
  validateProfile,
} from "../../../utils/demoProfile";

import ProfileFields from "./ProfileFields";

import "./Cadastro.css";

export default function Cadastro() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    ...emptyProfile,
  });

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");

  // Requisitos da senha demonstrativa.
  const rules = [
    [
      "Entre 8 e 20 caracteres",
      password.length >= 8 && password.length <= 20,
    ],
    [
      "Uma letra maiúscula",
      /[A-Z]/.test(password),
    ],
    [
      "Uma letra minúscula",
      /[a-z]/.test(password),
    ],
    [
      "Um número",
      /[0-9]/.test(password),
    ],
    [
      "Um caractere especial",
      /[^a-zA-Z0-9\s]/.test(password),
    ],
  ];

  // Atualiza os campos do formulário.
  function change(key, value) {
    setData((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError("");
  }

  // Preenche o formulário com dados fictícios.
  function fillDemo() {
    setData({
      ...defaultProfile,
      usuario: "cliente_demo",
    });

    setPassword("Encanto@123");
    setConfirmation("Encanto@123");
    setError("");
  }

  // Valida e cria o perfil demonstrativo.
  function submit(event) {
    event.preventDefault();

    setError("");

    const invalid = validateProfile(data);

    if (invalid) {
      setError(invalid);
      return;
    }

    // O usuário demo é reservado ao acesso demonstrativo.
    if (data.usuario.trim() === "demo") {
      setError(
        "Escolha um usuário de perfil com 8 a 15 caracteres."
      );

      return;
    }

    // Verifica todos os requisitos da senha.
    const validPassword = rules.every(
      ([, valid]) => valid
    );

    if (!validPassword) {
      setError(
        "A senha fictícia não atende a todos os requisitos."
      );

      return;
    }

    // Confere se as senhas são iguais.
    if (password !== confirmation) {
      setError("As senhas fictícias não coincidem.");
      return;
    }

    try {
      // Salva somente os dados permitidos do perfil.
      const profile = saveProfile(data);

      // Cria a sessão demonstrativa.
      sessionStorage.setItem(
        "encanto_session",
        JSON.stringify({
          id: "encanto-demo",
          name: profile.nome,
          username: "demo",
          simulated: true,
          createdAt: new Date().toISOString(),
        })
      );

      // Redireciona para a aba Perfil.
      navigate("/area_do_cliente/painel", {
        replace: true,
        state: {
          tab: "PERFIL",
        },
      });

    } catch {
      setError(
        "Não foi possível salvar o perfil neste navegador."
      );
    }
  }

  return (
    <div className="enc-register-page">

      <div className="enc-register-card">

        {/* Retorno à página de acesso */}

        <button
          type="button"
          className="enc-profile-link"
          onClick={() => navigate("/area_do_cliente")}
        >
          <ArrowLeftOutlined />
          Voltar ao acesso
        </button>

        {/* Cabeçalho */}

        <div className="enc-register-heading">

          <UserAddOutlined />

          <h1>Cadastre-se</h1>

          <p>
            Crie seu perfil demonstrativo no
            Encanto Gastronomia.
          </p>

        </div>

        {/* Aviso de demonstração */}

        <div className="enc-profile-notice">

          <SafetyCertificateOutlined />

          Use somente dados e senhas fictícios.
          Este cadastro substitui o perfil local
          de demonstração; não cria uma conta real.
          A senha é apenas validada e não será salva.

        </div>

        {/* Preenchimento automático */}

        <button
          type="button"
          className="enc-profile-secondary"
          onClick={fillDemo}
        >
          <ExperimentOutlined />
          Preencher dados fictícios
        </button>

        {/* Formulário de cadastro */}

        <form
          className="enc-profile-form"
          onSubmit={submit}
          autoComplete="off"
        >

          <ProfileFields
            data={data}
            onChange={change}
          />

          {/* Validação demonstrativa da senha */}

          <section className="enc-profile-section">

            <h2>Validação demonstrativa de senha</h2>

            <div className="enc-profile-grid">

              <div className="enc-profile-field">

                <label htmlFor="enc-register-password">
                  Senha fictícia *
                </label>

                <input
                  id="enc-register-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  maxLength={20}
                  aria-describedby="enc-password-rules"
                  required
                />

              </div>

              <div className="enc-profile-field">

                <label htmlFor="enc-register-confirm">
                  Confirmar senha *
                </label>

                <input
                  id="enc-register-confirm"
                  type="password"
                  autoComplete="new-password"
                  value={confirmation}
                  onChange={(event) => {
                    setConfirmation(event.target.value);
                    setError("");
                  }}
                  maxLength={20}
                  required
                />

              </div>

            </div>

            {/* Requisitos da senha */}

            <ul
              id="enc-password-rules"
              className="enc-password-rules"
            >

              {rules.map(([label, valid]) => (

                <li
                  key={label}
                  className={
                    valid ? "enc-rule-valid" : ""
                  }
                >

                  {valid ? (
                    <CheckCircleOutlined aria-hidden="true" />
                  ) : (
                    <CloseCircleOutlined aria-hidden="true" />
                  )}

                  <span className="enc-visually-hidden">
                    {valid
                      ? "Requisito atendido: "
                      : "Requisito não atendido: "}
                  </span>

                  {label}

                </li>

              ))}

            </ul>

            <p className="enc-profile-hint">

              Para voltar depois, use o acesso
              demonstrativo existente
              (demo / encanto123).

              O usuário do perfil e a senha acima
              não são credenciais de acesso.

            </p>

          </section>

          {/* Mensagem de erro */}

          {error && (

            <p
              role="alert"
              className="enc-profile-error"
            >
              {error}
            </p>

          )}

          {/* Finalização do cadastro */}

          <button
            type="submit"
            className="enc-profile-primary"
          >
            Criar perfil demonstrativo
            <ArrowRightOutlined />
          </button>

        </form>

      </div>

    </div>
  );
}
