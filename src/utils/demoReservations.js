
const KEY = "encanto_reservations";

export const HOURS = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export const CAPACITY = 24;

const MIN_PEOPLE = 1;
const MAX_PEOPLE = 8;

const RESERVATION_DURATION = 90 * 60 * 1000;
const SLOT_DURATION = 30 * 60 * 1000;

// Retorna a data atual no formato YYYY-MM-DD.
export function today() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Converte a data e o horário em timestamp.
export function reservationTime(reservation) {
  return new Date(
    `${reservation.date}T${reservation.hour}:00`
  ).getTime();
}

// Verifica se a quantidade de pessoas é válida.
function validPeople(people) {
  const quantity = Number(people);

  return (
    Number.isInteger(quantity) &&
    quantity >= MIN_PEOPLE &&
    quantity <= MAX_PEOPLE
  );
}

// Calcula o status atual da reserva.
export function statusOf(reservation, now = Date.now()) {
  if (reservation.status === "Cancelada") {
    return "Cancelada";
  }

  const end =
    reservationTime(reservation) + RESERVATION_DURATION;

  return end <= now
    ? "Concluída"
    : "Confirmada";
}

// Recupera as reservas armazenadas no navegador.
export function getReservations() {
  try {
    const rows = JSON.parse(
      localStorage.getItem(KEY) || "[]"
    );

    if (!Array.isArray(rows)) {
      return [];
    }

    return rows.filter(
      (reservation) =>
        reservation &&
        typeof reservation.id === "string" &&
        HOURS.includes(reservation.hour) &&
        Number.isFinite(reservationTime(reservation)) &&
        validPeople(reservation.people)
    );

  } catch {
    return [];
  }
}

// Salva as reservas no navegador.
export function saveReservations(rows) {
  localStorage.setItem(
    KEY,
    JSON.stringify(rows)
  );
}

// Verifica a disponibilidade durante toda a permanência.
export function available(
  date,
  hour,
  people,
  rows,
  exclude,
  now = Date.now()
) {
  const start = reservationTime({ date, hour });
  const quantity = Number(people);

  // Valida a data, o horário e a quantidade de pessoas.
  if (
    !date ||
    !HOURS.includes(hour) ||
    !Number.isFinite(start) ||
    start <= now ||
    !validPeople(quantity)
  ) {
    return false;
  }

  const end = start + RESERVATION_DURATION;

  // Verifica a ocupação a cada intervalo de 30 minutos.
  for (
    let time = start;
    time < end;
    time += SLOT_DURATION
  ) {
    const occupied = rows
      .filter((reservation) => {
        const reservationStart =
          reservationTime(reservation);

        const reservationEnd =
          reservationStart + RESERVATION_DURATION;

        return (
          reservation.id !== exclude &&
          reservation.status !== "Cancelada" &&
          reservationStart <= time &&
          reservationEnd > time
        );
      })
      .reduce(
        (total, reservation) =>
          total + Number(reservation.people),
        0
      );

    if (occupied + quantity > CAPACITY) {
      return false;
    }
  }

  return true;
}

// Recupera a próxima reserva futura confirmada.
export function nextReservation(now = Date.now()) {
  return (
    getReservations()
      .filter(
        (reservation) =>
          statusOf(reservation, now) === "Confirmada" &&
          reservationTime(reservation) > now
      )
      .sort(
        (a, b) =>
          reservationTime(a) - reservationTime(b)
      )[0] || null
  );
}

// Formata a data para o padrão brasileiro.
export function formatDate(date) {
  return date.split("-").reverse().join("/");
}
