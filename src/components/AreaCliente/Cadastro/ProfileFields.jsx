
import React from "react";

import {
  states,
  maskPhone,
  maskCep,
} from "../../../utils/demoProfile";

// Configuração dos campos compartilhados.
const groups = [
  {
    title: "Dados pessoais",
    fields: [
      ["nome", "Nome completo"],
      ["usuario", "Usuário do perfil"],
      ["email", "E-mail", "email"],
      ["telefone", "Telefone", "tel"],
      ["telefone2", "Telefone alternativo", "tel", true],
    ],
  },
  {
    title: "Endereço de entrega",
    fields: [
      ["cep", "CEP"],
      ["rua", "Rua"],
      ["numero", "Número"],
      ["complemento", "Complemento", "text", true],
      ["bairro", "Bairro"],
      ["cidade", "Cidade"],
      ["uf", "Estado"],
    ],
  },
];

// Define o limite de caracteres de cada campo.
function getMaxLength(key, type) {
  if (key === "usuario") return 15;
  if (key === "cep") return 9;
  if (type === "tel") return 15;

  return 120;
}

// Aplica a máscara correspondente ao campo.
function formatFieldValue(key, type, value) {
  if (key === "cep") {
    return maskCep(value);
  }

  if (type === "tel") {
    return maskPhone(value);
  }

  return value;
}

export default function ProfileFields({
  data,
  onChange,
  readOnly = false,
}) {
  return groups.map((group) => (

    <section
      className="enc-profile-section"
      key={group.title}
    >

      <h2>{group.title}</h2>

      <div className="enc-profile-grid">

        {group.fields.map(
          ([key, label, type = "text", optional]) => {

            const fieldId = `enc-profile-${key}`;
            const value = data[key] ?? "";

            return (

              <div
                className="enc-profile-field"
                key={key}
              >

                {readOnly ? (

                  /* Visualização dos dados salvos */

                  <>
                    <span className="enc-profile-field-label">
                      {label}
                    </span>

                    <p>
                      {value || "Não informado"}
                    </p>
                  </>

                ) : (

                  /* Campos editáveis */

                  <>

                    <label htmlFor={fieldId}>
                      {label}
                      {!optional && " *"}
                    </label>

                    {key === "uf" ? (

                      <select
                        id={fieldId}
                        value={value}
                        required={!optional}
                        onChange={(event) =>
                          onChange(key, event.target.value)
                        }
                      >

                        <option value="">
                          Selecione o estado
                        </option>

                        {states.map((uf) => (

                          <option
                            key={uf}
                            value={uf}
                          >
                            {uf}
                          </option>

                        ))}

                      </select>

                    ) : (

                      <input
                        id={fieldId}
                        type={type}
                        value={value}
                        required={!optional}
                        maxLength={getMaxLength(key, type)}
                        inputMode={
                          key === "cep"
                            ? "numeric"
                            : undefined
                        }
                        autoComplete="off"
                        onChange={(event) =>
                          onChange(
                            key,
                            formatFieldValue(
                              key,
                              type,
                              event.target.value
                            )
                          )
                        }
                      />

                    )}

                  </>

                )}

              </div>

            );
          }
        )}

      </div>

    </section>

  ));
}
