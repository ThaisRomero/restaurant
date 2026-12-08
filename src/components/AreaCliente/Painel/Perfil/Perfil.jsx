
import React, { useState } from "react";

import {
  UserOutlined,
  EditOutlined,
  SaveOutlined,
  SafetyCertificateOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";

import {
  defaultProfile,
  readProfile,
  saveProfile,
  validateProfile,
} from "../../../../utils/demoProfile";

import ProfileFields from "../../Cadastro/ProfileFields";

import "../../Cadastro/Cadastro.css";
import "./Perfil.css";

export default function Perfil({ onProfileChange }) {

  const [profile, setProfile] = useState(
    () => readProfile() || { ...defaultProfile }
  );

  const [draft, setDraft] = useState(profile);
  const [editing, setEditing] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Atualiza os dados temporários da edição.
  function change(key, value) {
    setDraft((previous) => ({
      ...previous,
      [key]: value,
    }));

    setError("");
    setSuccess("");
  }

  // Inicia a edição do perfil.
  function startEditing() {
    setDraft({ ...profile });
    setEditing(true);
    setError("");
    setSuccess("");
  }

  // Cancela a edição sem alterar os dados salvos.
  function cancelEditing() {
    setEditing(false);
    setDraft({ ...profile });
    setError("");
    setSuccess("");
  }

  // Preenche o formulário com dados fictícios.
  function fillDemoProfile() {
    setDraft({ ...defaultProfile });
    setError("");
    setSuccess("");
  }

  // Valida e salva as alterações.
  function save(event) {
    event.preventDefault();

    if (!editing) {
      return;
    }

    setError("");
    setSuccess("");

    const invalid = validateProfile(draft);

    if (invalid) {
      setError(invalid);
      return;
    }

    try {
      const saved = saveProfile(draft);

      setProfile(saved);
      setDraft({ ...saved });
      setEditing(false);

      setSuccess(
        "Perfil demonstrativo atualizado com sucesso."
      );

      // Atualiza os dados exibidos no painel.
      if (typeof onProfileChange === "function") {
        onProfileChange(saved);
      }

    } catch {
      setError(
        "Não foi possível salvar os dados neste navegador."
      );
    }
  }

  const currentProfile = editing ? draft : profile;

  return (
    <div className="enc-profile-page">

      {/* Cabeçalho */}

      <div className="enc-profile-heading">

        <h2>Meu perfil</h2>

        <p>
          Gerencie suas informações e preferências
          demonstrativas.
        </p>

      </div>

      {/* Identificação do cliente */}

      <div className="enc-profile-banner">

        <div className="enc-profile-avatar">
          <UserOutlined />
        </div>

        <div className="enc-profile-name">

          <h3>{profile.nome}</h3>

          <p>
            Conta demonstrativa · {profile.usuario}
          </p>

        </div>

        {!editing && (

          <button
            type="button"
            className="enc-profile-secondary"
            onClick={startEditing}
          >
            <EditOutlined />
            Editar perfil
          </button>

        )}

      </div>

      {/* Aviso de demonstração */}

      <div className="enc-profile-notice">

        <SafetyCertificateOutlined />

        Utilize somente dados fictícios. O perfil e os
        pedidos ficam neste navegador e não são
        separados por contas reais.

      </div>

      {/* Formulário do perfil */}

      <form
        className="enc-profile-form"
        onSubmit={save}
        autoComplete="off"
      >

        {editing && (

          <button
            type="button"
            className="enc-profile-secondary"
            onClick={fillDemoProfile}
          >
            <ExperimentOutlined />
            Preencher dados fictícios
          </button>

        )}

        <ProfileFields
          data={currentProfile}
          onChange={change}
          readOnly={!editing}
        />

        {/* Preferências */}

        <section className="enc-profile-section">

          <h2>Preferências</h2>

          <label className="enc-profile-preference">

            <input
              type="checkbox"
              checked={currentProfile.useSavedAddress}
              disabled={!editing}
              onChange={(event) =>
                change(
                  "useSavedAddress",
                  event.target.checked
                )
              }
            />

            Utilizar endereço salvo no checkout

          </label>

        </section>

        {/* Mensagens de feedback */}

        {error && (

          <p
            className="enc-profile-error"
            role="alert"
          >
            {error}
          </p>

        )}

        {success && (

          <p
            className="enc-profile-success"
            role="status"
          >
            {success}
          </p>

        )}

        {/* Ações da edição */}

        {editing && (

          <div className="enc-profile-actions">

            <button
              type="button"
              className="enc-profile-secondary"
              onClick={cancelEditing}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="enc-profile-primary"
            >
              <SaveOutlined />
              Salvar alterações
            </button>

          </div>

        )}

      </form>

    </div>
  );
}
