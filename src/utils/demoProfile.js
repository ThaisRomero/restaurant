
export const PROFILE_KEY = "encanto_demo_profile";

// Dados fictícios utilizados na demonstração.
export const defaultProfile = {
  nome: "Cliente Demonstração",
  usuario: "demo",
  email: "cliente@example.com",
  telefone: "(12) 90000-0000",
  telefone2: "",
  cep: "00000-000",
  rua: "Rua Exemplo",
  numero: "123",
  complemento: "",
  bairro: "Bairro Modelo",
  cidade: "Jacareí",
  uf: "SP",
  useSavedAddress: true,
};

// Estrutura vazia utilizada no cadastro.
export const emptyProfile = Object.fromEntries(
  Object.keys(defaultProfile).map((key) => [
    key,
    key === "useSavedAddress" ? true : "",
  ])
);

// Estados brasileiros e Distrito Federal.
export const states = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF",
  "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS",
  "RO", "RR", "SC", "SP", "SE", "TO",
];

// Padroniza os dados e mantém somente os campos permitidos.
function normalizeProfile(profile, fallback = emptyProfile) {
  return Object.fromEntries(
    Object.keys(defaultProfile).map((key) => {
      const value = profile?.[key];

      if (key === "useSavedAddress") {
        return [
          key,
          typeof value === "boolean"
            ? value
            : fallback[key],
        ];
      }

      return [
        key,
        typeof value === "string"
          ? value.trim()
          : fallback[key],
      ];
    })
  );
}

// Recupera o perfil armazenado no navegador.
export function readProfile() {
  try {
    const data = JSON.parse(
      localStorage.getItem(PROFILE_KEY)
    );

    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data)
    ) {
      return null;
    }

    return normalizeProfile(data, defaultProfile);

  } catch {
    return null;
  }
}

// Salva somente os dados permitidos do perfil.
export function saveProfile(profile) {
  const safe = normalizeProfile(profile);

  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify(safe)
  );

  return safe;
}

// Valida os campos do perfil.
export function validateProfile(profile) {
  const data = normalizeProfile(profile);

  const requiredFields = [
    "nome",
    "usuario",
    "email",
    "telefone",
    "cep",
    "rua",
    "numero",
    "bairro",
    "cidade",
    "uf",
  ];

  if (requiredFields.some((key) => !data[key])) {
    return "Preencha todos os campos obrigatórios.";
  }

  // Mantém a exceção do usuário demonstrativo.
  const validUsername =
    /^[a-zA-Z0-9_.-]{8,15}$/.test(data.usuario);

  if (!validUsername && data.usuario !== "demo") {
    return "O usuário deve ter de 8 a 15 caracteres (letras, números, ponto, hífen ou sublinhado).";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return "Informe um e-mail fictício válido.";
  }

  const phone = data.telefone.replace(/\D/g, "");

  const alternativePhone =
    data.telefone2.replace(/\D/g, "");

  if (
    phone.length !== 11 ||
    (
      data.telefone2 &&
      alternativePhone.length !== 11
    )
  ) {
    return "Informe telefones com 11 dígitos.";
  }

  if (data.cep.replace(/\D/g, "").length !== 8) {
    return "Informe um CEP com 8 dígitos.";
  }

  if (!states.includes(data.uf)) {
    return "Selecione um estado.";
  }

  return "";
}

// Aplica a máscara de telefone.
export function maskPhone(value) {
  const numbers = String(value ?? "")
    .replace(/\D/g, "")
    .slice(0, 11);

  if (!numbers) {
    return "";
  }

  if (numbers.length <= 2) {
    return "(" + numbers;
  }

  return (
    "(" +
    numbers.slice(0, 2) +
    ") " +
    numbers.slice(2, 7) +
    (
      numbers.length > 7
        ? "-" + numbers.slice(7)
        : ""
    )
  );
}

// Aplica a máscara de CEP.
export function maskCep(value) {
  const numbers = String(value ?? "")
    .replace(/\D/g, "")
    .slice(0, 8);

  return (
    numbers.slice(0, 5) +
    (
      numbers.length > 5
        ? "-" + numbers.slice(5)
        : ""
    )
  );
}
