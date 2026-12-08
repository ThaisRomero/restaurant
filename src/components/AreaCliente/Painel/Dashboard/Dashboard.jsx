import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShoppingOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  WalletOutlined,
  CalendarOutlined,
  HeartOutlined,
  ArrowRightOutlined,
  RightOutlined,
  ShopOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import "./Dashboard.css";
import { useFavorites } from "../../../../utils/demoFavorites";
import { nextReservation, formatDate } from "../../../../utils/demoReservations";

const STEP_DURATION = 12000;

// Formata valores monetários.
function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Recupera os pedidos realizados.
function getOrders() {
  try {
    const orders = JSON.parse(
      localStorage.getItem("encanto_orders") || "[]"
    );

    if (!Array.isArray(orders)) return [];

    return orders.sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );
  } catch {
    return [];
  }
}

// Calcula o status atual de cada pedido.
function getOrderStatus(order, currentTime) {
  const statuses =
    order.deliveryType === "retirada"
      ? [
          "confirmed",
          "preparing",
          "ready",
          "completed",
        ]
      : [
          "confirmed",
          "preparing",
          "ready",
          "delivering",
          "completed",
        ];

  const start = new Date(
    order.trackingStartedAt || order.createdAt
  ).getTime();

  const elapsed = Number.isFinite(start)
    ? Math.max(0, currentTime - start)
    : 0;

  const calculatedStep = Math.floor(
    elapsed / STEP_DURATION
  );

  const savedStep = statuses.indexOf(
    order.orderStatus
  );

  const currentStep = Math.min(
    Math.max(calculatedStep, savedStep, 0),
    statuses.length - 1
  );

  return statuses[currentStep];
}

// Traduz os status para português.
function getStatusLabel(status, deliveryType) {
  const labels = {
    confirmed: "Pedido confirmado",
    preparing: "Em preparação",
    ready:
      deliveryType === "retirada"
        ? "Pronto para retirada"
        : "Pedido pronto",
    delivering: "Saiu para entrega",
    completed:
      deliveryType === "retirada"
        ? "Retirado"
        : "Entregue",
  };

  return labels[status] || "Pedido confirmado";
}

const Dashboard = ({ onSelectTab }) => {
  const navigate = useNavigate();
  const { ids: favoriteIds } = useFavorites();

  const [orders, setOrders] = useState(getOrders);

  const [currentTime, setCurrentTime] = useState(
    Date.now()
  );

  // Atualiza os pedidos e seus status.
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(getOrders());
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const updatedOrders = orders.map((order) => ({
    ...order,
    currentStatus: getOrderStatus(
      order,
      currentTime
    ),
  }));

  // Indicadores dinâmicos.

  const totalOrders = updatedOrders.length;

  const completedOrders = updatedOrders.filter(
    (order) => order.currentStatus === "completed"
  ).length;

  const activeOrders =
    totalOrders - completedOrders;

  const totalSpent = updatedOrders.reduce(
    (total, order) =>
      total + Number(order.total || 0),
    0
  );

  const recentOrders = updatedOrders.slice(0, 3);

  const upcoming = nextReservation(currentTime);

  const indicators = [
    {
      id: "total",
      title: "Total de pedidos",
      value: totalOrders,
      description: "Pedidos realizados",
      icon: ShoppingOutlined,
    },
    {
      id: "active",
      title: "Em andamento",
      value: activeOrders,
      description: "Pedidos em processamento",
      icon: ClockCircleOutlined,
    },
    {
      id: "completed",
      title: "Pedidos concluídos",
      value: completedOrders,
      description: "Entregues ou retirados",
      icon: CheckCircleOutlined,
    },
    {
      id: "spent",
      title: "Total em pedidos",
      value: formatCurrency(totalSpent),
      description: "Valor acumulado",
      icon: WalletOutlined,
    },
    {
      id: "reservation",
      title: "Próxima reserva",
      value: upcoming ? formatDate(upcoming.date) : "—",
      description: upcoming ? `${upcoming.hour} · ${upcoming.people} pessoa(s)` : "Nenhuma reserva futura",
      icon: CalendarOutlined,
    },
    {
      id: "favorites",
      title: "Pratos favoritos",
      value: favoriteIds.length,
      description: favoriteIds.length ? "Pratos salvos" : "Nenhum prato favorito",
      icon: HeartOutlined,
    },
  ];

  // Navega entre as abas do painel.
  function openTab(tab) {
    if (typeof onSelectTab === "function") {
      onSelectTab(tab);
    } else {
      navigate("/area_do_cliente/painel", {
        state: { tab },
      });
    }
  }

  const quickActions = [
    {
      id: "delivery",
      title: "Novo pedido",
      description: "Explore nosso cardápio",
      icon: ShopOutlined,
      action: () => navigate("/delivery"),
    },
    {
      id: "orders",
      title: "Meus pedidos",
      description: "Consulte seu histórico",
      icon: ShoppingOutlined,
      action: () => openTab("PEDIDOS"),
    },
    {
      id: "reservations",
      title: "Minhas reservas",
      description: "Acesse suas reservas",
      icon: CalendarOutlined,
      action: () => openTab("RESERVAS"),
    },
    {
      id: "favorites",
      title: "Meus favoritos",
      description: "Seus pratos preferidos",
      icon: HeartOutlined,
      action: () => openTab("FAVORITOS"),
    },
  ];

  return (
    <div className="client-dashboard">

      {/* Cabeçalho */}

      <div className="client-dashboard-heading">

        <h2>Visão geral</h2>

        <p>
          Acompanhe suas atividades no
          Encanto Gastronomia.
        </p>

      </div>

      {/* Indicadores */}

      <div className="client-dashboard-indicators">

        {indicators.map((indicator) => {

          const IndicatorIcon = indicator.icon;

          return (

            <article
              className={`client-dashboard-indicator ${
                indicator.id === "active"
                  ? "indicator-active"
                  : ""
              }`}
              key={indicator.id}
            >

              <div className="client-indicator-top">

                <span>{indicator.title}</span>

                <div className="client-indicator-icon">
                  <IndicatorIcon />
                </div>

              </div>

              <strong>{indicator.value}</strong>

              <small>{indicator.description}</small>

            </article>

          );

        })}

      </div>

      {/* Pedidos recentes e acesso rápido */}

      <div className="client-dashboard-grid">

        {/* Pedidos recentes */}

        <section className="client-dashboard-card">

          <div className="client-dashboard-card-header">

            <div>

              <h3>Pedidos recentes</h3>

              <p>Seus últimos três pedidos</p>

            </div>

            <button
              type="button"
              className="client-dashboard-link"
              onClick={() => openTab("PEDIDOS")}
            >
              Ver todos
              <ArrowRightOutlined />
            </button>

          </div>

          {!recentOrders.length ? (

            <div className="client-dashboard-empty">

              <ShoppingOutlined />

              <h4>Nenhum pedido realizado</h4>

              <p>
                Conheça nosso cardápio e faça
                seu primeiro pedido.
              </p>

              <button
                type="button"
                className="client-dashboard-button"
                onClick={() => navigate("/delivery")}
              >
                Explorar cardápio
                <ArrowRightOutlined />
              </button>

            </div>

          ) : (

            <div className="client-recent-orders">

              {recentOrders.map((order) => {

                const completed =
                  order.currentStatus === "completed";

                const date = new Date(
                  order.createdAt
                );

                return (

                  <button
                    type="button"
                    className="client-recent-order"
                    key={order.id}
                    onClick={() =>
                      navigate(
                        `/delivery/acompanhamento/${order.id}`
                      )
                    }
                  >

                    <div className="client-order-icon">
                      <ShoppingOutlined />
                    </div>

                    <div className="client-order-info">

                      <strong>{order.id}</strong>

                      <small>

                        {date.toLocaleDateString(
                          "pt-BR"
                        )}

                        {" às "}

                        {date.toLocaleTimeString(
                          "pt-BR",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}

                      </small>

                      <span
                        className={`client-order-status ${
                          completed
                            ? "completed"
                            : "in-progress"
                        }`}
                      >

                        {completed ? (
                          <CheckCircleOutlined />
                        ) : (
                          <ClockCircleOutlined />
                        )}

                        {getStatusLabel(
                          order.currentStatus,
                          order.deliveryType
                        )}

                      </span>

                    </div>

                    <div className="client-order-value">

                      <strong>
                        {formatCurrency(order.total)}
                      </strong>

                    </div>

                    <RightOutlined
                      className="client-order-arrow"
                    />

                  </button>

                );

              })}

            </div>

          )}

        </section>

        {/* Acesso rápido */}

        <section className="client-dashboard-card">

          <div className="client-dashboard-card-header">

            <div>

              <h3>Acesso rápido</h3>

              <p>O que deseja fazer hoje?</p>

            </div>

          </div>

          <div className="client-quick-actions">

            {quickActions.map((item) => {

              const ActionIcon = item.icon;

              return (

                <button
                  type="button"
                  className="client-quick-action"
                  key={item.id}
                  onClick={item.action}
                >

                  <div className="client-quick-icon">
                    <ActionIcon />
                  </div>

                  <strong>{item.title}</strong>

                  <small>
                    {item.description}
                  </small>

                  <ArrowRightOutlined
                    className="client-quick-arrow"
                  />

                </button>

              );

            })}

          </div>

        </section>

      </div>

      {/* Reservas */}

      <section className="client-dashboard-card client-reservation-card">

        <div className="client-dashboard-card-header">

          <div>

            <h3>Próximas reservas</h3>

            <p>
              Acompanhe suas reservas no restaurante.
            </p>

          </div>

          <button
            type="button"
            className="client-dashboard-link"
            onClick={() => openTab("RESERVAS")}
          >
            Ver reservas
            <ArrowRightOutlined />
          </button>

        </div>

        <div className="client-reservation-empty">

          <div className="client-reservation-icon">
            <CalendarOutlined />
          </div>

          <div>

            <strong>
              {upcoming ? `Reserva ${upcoming.id}` : "Nenhuma reserva futura"}
            </strong>

            <p>
              {upcoming ? `${formatDate(upcoming.date)} às ${upcoming.hour} · ${upcoming.people} pessoa(s)` : "Reserve sua mesa e acompanhe suas próximas visitas."}
            </p>

          </div>

        </div>

      </section>

      {/* Aviso de demonstração */}

      <div className="client-dashboard-notice">

        <SafetyCertificateOutlined />

        <p>
          Ambiente demonstrativo. As reservas, pedidos e valores
          apresentados são fictícios e ficam armazenados
          neste navegador.
        </p>

      </div>

    </div>
  );
};

export default Dashboard;
