
import React, { useEffect, useState } from "react";

import {
  CalendarOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  PlusOutlined,
  EditOutlined,
  CloseCircleOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import { Modal } from "antd";

import {
  HOURS,
  today,
  available,
  getReservations,
  saveReservations,
  statusOf,
  reservationTime,
  formatDate,
} from "../../../../utils/demoReservations";

import "./Reservas.css";

const Reservas = () => {
  const [rows, setRows] = useState(getReservations);
  const [date, setDate] = useState(today);
  const [people, setPeople] = useState(2);
  const [hour, setHour] = useState("");
  const [notes, setNotes] = useState("");
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState("Todas");
  const [now, setNow] = useState(Date.now);
  const [feedback, setFeedback] = useState(null);
  const [cancelId, setCancelId] = useState(null);

  // Atualiza as reservas e seus status.
  useEffect(() => {
    function refresh() {
      setRows(getReservations());
      setNow(Date.now());
    }

    const timer = setInterval(refresh, 1000);

    window.addEventListener("storage", refresh);

    return () => {
      clearInterval(timer);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  // Restaura os campos do formulário.
  function reset() {
    setEditing(null);
    setDate(today());
    setPeople(2);
    setHour("");
    setNotes("");
  }

  // Confirma uma nova reserva ou um reagendamento.
  function submit(event) {
    event.preventDefault();

    const latest = getReservations();

    const old = latest.find(
      (reservation) => reservation.id === editing
    );

    if (
      editing &&
      (
        !old ||
        old.status === "Cancelada" ||
        reservationTime(old) <= Date.now()
      )
    ) {
      setFeedback({
        error: true,
        text: "Esta reserva não pode mais ser alterada.",
      });

      return;
    }

    if (!available(date, hour, people, latest, editing)) {
      setFeedback({
        error: true,
        text: "Selecione um horário disponível e futuro.",
      });

      return;
    }

    const item = {
      id:
        editing ||
        `RES-${Date.now().toString(36).toUpperCase()}-${Math.random()
          .toString(36)
          .slice(2, 6)
          .toUpperCase()}`,

      date,
      hour,
      people: Number(people),
      notes: notes.trim(),
      status: "Confirmada",
      createdAt: old?.createdAt || new Date().toISOString(),
      simulated: true,
    };

    const updated = editing
      ? latest.map((reservation) =>
          reservation.id === editing
            ? item
            : reservation
        )
      : [item, ...latest];

    try {
      saveReservations(updated);
      setRows(updated);

      setFeedback({
        error: false,
        text: editing
          ? "Reserva reagendada com sucesso!"
          : "Reserva confirmada com sucesso!",
      });

      reset();
      setFilter("Todas");

    } catch {
      setFeedback({
        error: true,
        text: "Não foi possível salvar a reserva neste navegador.",
      });
    }
  }

  // Carrega os dados da reserva para edição.
  function edit(reservation) {
    setEditing(reservation.id);
    setDate(reservation.date);
    setHour(reservation.hour);
    setPeople(Number(reservation.people));
    setNotes(reservation.notes || "");
    setFeedback(null);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document
      .getElementById("reservation-form")
      ?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "center",
      });
  }

  // Cancela uma reserva futura.
  function cancel() {
    const latest = getReservations();

    const target = latest.find(
      (reservation) => reservation.id === cancelId
    );

    if (
      !target ||
      target.status === "Cancelada" ||
      reservationTime(target) <= Date.now()
    ) {
      setFeedback({
        error: true,
        text: "Esta reserva não pode mais ser cancelada.",
      });

      setCancelId(null);
      return;
    }

    try {
      const updated = latest.map((reservation) =>
        reservation.id === cancelId
          ? {
              ...reservation,
              status: "Cancelada",
              cancelledAt: new Date().toISOString(),
            }
          : reservation
      );

      saveReservations(updated);
      setRows(updated);

      if (editing === cancelId) {
        reset();
      }

      setFeedback({
        error: false,
        text: "Reserva cancelada.",
      });

    } catch {
      setFeedback({
        error: true,
        text: "Não foi possível cancelar a reserva.",
      });

    } finally {
      setCancelId(null);
    }
  }

  // Verifica se o horário selecionado continua disponível.
  const validHour = available(
    date,
    hour,
    people,
    rows,
    editing,
    now
  );

  // Atualiza, filtra e ordena o histórico.
  const visible = rows
    .map((reservation) => ({
      ...reservation,
      currentStatus: statusOf(reservation, now),
    }))
    .filter(
      (reservation) =>
        filter === "Todas" ||
        reservation.currentStatus === filter
    )
    .sort(
      (a, b) =>
        reservationTime(b) - reservationTime(a)
    );

  return (
    <div className="enc-reservations">

      {/* Cabeçalho */}

      <div className="enc-res-heading">

        <h2>Minhas reservas</h2>

        <p>
          Reserve sua mesa e acompanhe suas experiências
          no Encanto Gastronomia.
        </p>

      </div>

      {/* Mensagens */}

      {feedback && (
        <div
          className={`enc-res-feedback ${
            feedback.error ? "is-error" : ""
          }`}
          role={feedback.error ? "alert" : "status"}
        >
          {feedback.text}
        </div>
      )}

      {/* Formulário */}

      <form
        id="reservation-form"
        className="enc-res-card"
        onSubmit={submit}
      >

        <div className="enc-res-card-heading">

          <div className="enc-res-icon">
            <CalendarOutlined />
          </div>

          <div>

            <h3>
              {editing
                ? "Reagendar reserva"
                : "Nova reserva"}
            </h3>

            <p>
              Planeje sua próxima visita ao restaurante.
            </p>

          </div>

        </div>

        {/* Data e quantidade de pessoas */}

        <div className="enc-res-fields">

          <label>

            Data da reserva

            <input
              type="date"
              min={today()}
              value={date}
              required
              onChange={(event) => {
                setDate(event.target.value);
                setHour("");
              }}
            />

          </label>

          <label>

            Quantidade de pessoas

            <select
              value={people}
              onChange={(event) => {
                setPeople(Number(event.target.value));
                setHour("");
              }}
            >

              {Array.from(
                { length: 8 },
                (_, index) => (
                  <option
                    key={index + 1}
                    value={index + 1}
                  >
                    {index + 1}{" "}
                    {index === 0
                      ? "pessoa"
                      : "pessoas"}
                  </option>
                )
              )}

            </select>

          </label>

        </div>

        {/* Horários disponíveis */}

        <fieldset className="enc-res-hours">

          <legend>Horários disponíveis</legend>

          <div>

            {HOURS.map((item) => (

              <button
                type="button"
                key={item}
                disabled={
                  !available(
                    date,
                    item,
                    people,
                    rows,
                    editing,
                    now
                  )
                }
                className={
                  hour === item ? "selected" : ""
                }
                aria-pressed={hour === item}
                onClick={() => setHour(item)}
              >
                {item}
              </button>

            ))}

          </div>

          <small>
            Horários indisponíveis aparecem desabilitados.
            Permanência simulada: 90 minutos.
          </small>

        </fieldset>

        {/* Observações */}

        <label className="enc-res-notes">

          Observações (opcional)

          <textarea
            rows={3}
            maxLength={250}
            value={notes}
            onChange={(event) =>
              setNotes(event.target.value)
            }
            placeholder="Ocasião especial ou outras informações (somente fictícias)"
          />

          <small>{notes.length}/250</small>

        </label>

        {/* Resumo */}

        <div className="enc-res-summary">

          <strong>Resumo da reserva</strong>

          <div>

            <span>
              <CalendarOutlined />
              {date ? formatDate(date) : "—"}
            </span>

            <span>
              <ClockCircleOutlined />
              {hour || "—"}
            </span>

            <span>
              <TeamOutlined />
              {people}{" "}
              {people === 1 ? "pessoa" : "pessoas"}
            </span>

          </div>

        </div>

        {/* Ações do formulário */}

        <div className="enc-res-actions">

          <button
            className="enc-res-primary"
            type="submit"
            disabled={!validHour}
          >

            {editing
              ? <EditOutlined />
              : <PlusOutlined />}

            {editing
              ? "Salvar alteração"
              : "Confirmar reserva"}

          </button>

          {editing && (

            <button
              type="button"
              className="enc-res-secondary"
              onClick={reset}
            >
              Cancelar edição
            </button>

          )}

        </div>

        <p className="enc-res-notice">
          <SafetyCertificateOutlined /> Ambiente
          demonstrativo. Nenhuma reserva real será realizada.
        </p>

      </form>

      {/* Cabeçalho do histórico */}

      <div className="enc-res-history-heading">

        <h3>Histórico de reservas</h3>

        <div
          className="enc-res-filters"
          role="group"
          aria-label="Filtrar reservas"
        >

          {[
            "Todas",
            "Confirmada",
            "Concluída",
            "Cancelada",
          ].map((item) => (

            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className={
                filter === item ? "selected" : ""
              }
              onClick={() => setFilter(item)}
            >

              {item === "Todas"
                ? item
                : `${item}s`}

            </button>

          ))}

        </div>

      </div>

      {/* Histórico vazio */}

      {!visible.length ? (

        <div className="enc-res-card enc-res-empty">

          <CalendarOutlined />

          <h4>Nenhuma reserva encontrada</h4>

          <p>Suas reservas aparecerão aqui.</p>

        </div>

      ) : (

        visible.map((reservation) => (

          <article
            key={reservation.id}
            className="enc-res-card enc-res-entry"
          >

            <div className="enc-res-entry-top">

              <strong>{reservation.id}</strong>

              <span
                className={`enc-res-status ${
                  reservation.currentStatus === "Confirmada"
                    ? "confirmed"
                    : reservation.currentStatus === "Cancelada"
                    ? "cancelled"
                    : "completed"
                }`}
              >
                {reservation.currentStatus}
              </span>

            </div>

            <div className="enc-res-meta">

              <span>
                <CalendarOutlined />
                {formatDate(reservation.date)}
              </span>

              <span>
                <ClockCircleOutlined />
                {reservation.hour}
              </span>

              <span>
                <TeamOutlined />
                {reservation.people}{" "}
                {Number(reservation.people) === 1
                  ? "pessoa"
                  : "pessoas"}
              </span>

            </div>

            {reservation.notes && (

              <p className="enc-res-observation">
                Observações: {reservation.notes}
              </p>

            )}

            {reservation.currentStatus === "Confirmada" &&
              reservationTime(reservation) > now && (

                <div className="enc-res-actions">

                  <button
                    type="button"
                    className="enc-res-secondary"
                    onClick={() => edit(reservation)}
                  >
                    <EditOutlined />
                    Reagendar
                  </button>

                  <button
                    type="button"
                    className="enc-res-danger"
                    onClick={() =>
                      setCancelId(reservation.id)
                    }
                  >
                    <CloseCircleOutlined />
                    Cancelar reserva
                  </button>

                </div>

              )}

          </article>

        ))

      )}

      {/* Confirmação de cancelamento */}

      <Modal
        title="Cancelar reserva?"
        open={Boolean(cancelId)}
        onCancel={() => setCancelId(null)}
        onOk={cancel}
        okText="Cancelar reserva"
        cancelText="Voltar"
        okButtonProps={{ danger: true }}
      >

        <p>
          Esta ação libera a capacidade ocupada pela
          reserva e a mantém no histórico como cancelada.
        </p>

      </Modal>

    </div>
  );
};

export default Reservas;
