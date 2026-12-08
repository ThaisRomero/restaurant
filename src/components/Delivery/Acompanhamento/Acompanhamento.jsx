
import React, { useEffect, useState } from "react";
import {
  useNavigate,
  useParams,
  Navigate,
} from "react-router-dom";

import {
  CheckOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ShopOutlined,
  CarOutlined,
  ShoppingOutlined,
  FireOutlined,
  FileDoneOutlined,
  HomeOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  SafetyCertificateOutlined,
  ExperimentOutlined,
} from "@ant-design/icons";

import "../Checkout/Checkout.css";
import "./Acompanhamento.css";

const STEP_DURATION = 12000;

function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function getOrders() {
  try {
    const orders = JSON.parse(
      localStorage.getItem("encanto_orders") || "[]"
    );

    return Array.isArray(orders) ? orders : [];
  } catch {
    return [];
  }
}

function getOrder(id) {
  return getOrders().find((order) => order.id === id);
}

function getSteps(deliveryType) {
  const initialSteps = [
    {
      status: "confirmed",
      title: "Pedido confirmado",
      description: "Recebemos seu pedido com sucesso.",
      icon: FileDoneOutlined,
      time: "35 a 50 minutos",
    },
    {
      status: "preparing",
      title: "Em preparação",
      description:
        "Nossa equipe está preparando seus pratos.",
      icon: FireOutlined,
      time: "25 a 40 minutos",
    },
    {
      status: "ready",
      title: "Pedido pronto",
      description:
        "Seus pratos foram preparados com todo cuidado.",
      icon: ShoppingOutlined,
      time: "15 a 25 minutos",
    },
  ];

  if (deliveryType === "retirada") {
    return [
      {
        ...initialSteps[0],
        time: "20 a 30 minutos",
      },
      {
        ...initialSteps[1],
        time: "10 a 20 minutos",
      },
      {
        ...initialSteps[2],
        title: "Pronto para retirada",
        description:
          "Seu pedido está disponível no restaurante.",
        time: "Disponível agora",
      },
      {
        status: "completed",
        title: "Pedido retirado",
        description:
          "Bom apetite! Agradecemos sua preferência.",
        icon: CheckCircleOutlined,
        time: "Pedido concluído",
      },
    ];
  }

  return [
    ...initialSteps,
    {
      status: "delivering",
      title: "Saiu para entrega",
      description: "Seu pedido está a caminho.",
      icon: CarOutlined,
      time: "5 a 15 minutos",
    },
    {
      status: "completed",
      title: "Pedido entregue",
      description:
        "Bom apetite! Agradecemos sua preferência.",
      icon: HomeOutlined,
      time: "Pedido concluído",
    },
  ];
}

function calculateStep(order, steps, currentTime) {
  if (!order) return 0;

  const start = new Date(
    order.trackingStartedAt || order.createdAt
  ).getTime();

  if (!Number.isFinite(start)) return 0;

  const elapsed = Math.max(0, currentTime - start);

  const calculated = Math.floor(
    elapsed / STEP_DURATION
  );

  const savedStep = steps.findIndex(
    (step) => step.status === order.orderStatus
  );

  return Math.min(
    Math.max(calculated, savedStep, 0),
    steps.length - 1
  );
}

const Acompanhamento = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState(() =>
    getOrder(id)
  );

  const [currentTime, setCurrentTime] = useState(
    Date.now()
  );

  const steps = getSteps(order?.deliveryType);

  const currentStep = calculateStep(
    order,
    steps,
    currentTime
);

  const currentStatus = steps[currentStep];

  const isCompleted =
    currentStep === steps.length - 1;

  const progress =
    (currentStep / (steps.length - 1)) * 100;

  const CurrentIcon = currentStatus.icon;

  const paymentNames = {
    pix: "Pix",
    credito: "Cartão de crédito",
    debito: "Cartão de débito",
    dinheiro: "Dinheiro",
  };

  // Recupera o pedido caso o ID da rota seja alterado.
  useEffect(() => {
    setOrder(getOrder(id));
  }, [id]);

  // Atualiza a página automaticamente.
  useEffect(() => {
    if (!order || isCompleted) return;

    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [order, isCompleted]);

  // Persiste o progresso no histórico de pedidos.
  useEffect(() => {
    if (!order) return;

    const status = currentStatus.status;

    if (order.orderStatus === status) return;

    const updatedOrder = {
      ...order,
      orderStatus: status,
      updatedAt: new Date().toISOString(),
    };

    const orders = getOrders().map((item) =>
      item.id === updatedOrder.id
        ? updatedOrder
        : item
    );

    localStorage.setItem(
      "encanto_orders",
      JSON.stringify(orders)
    );

    setOrder(updatedOrder);

  }, [order, currentStatus.status]);

  function saveOrder(updatedOrder) {
    const orders = getOrders().map((item) =>
      item.id === updatedOrder.id
        ? updatedOrder
        : item
    );

    localStorage.setItem(
      "encanto_orders",
      JSON.stringify(orders)
    );

    setOrder(updatedOrder);
    setCurrentTime(Date.now());
  }

  // Avança manualmente para o próximo status.
  function nextStatus() {
    if (isCompleted) return;

    const nextStep = currentStep + 1;

    const updatedOrder = {
      ...order,
      orderStatus: steps[nextStep].status,
      trackingStartedAt: new Date(
        Date.now() - nextStep * STEP_DURATION
      ).toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrder(updatedOrder);
  }

  // Reinicia somente o acompanhamento simulado.
  function restartSimulation() {
    const updatedOrder = {
      ...order,
      orderStatus: "confirmed",
      trackingStartedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    saveOrder(updatedOrder);
  }

  if (!order) {
    return <Navigate to="/delivery" replace />;
  }

  const trackingStart = new Date(
    order.trackingStartedAt || order.createdAt
  ).getTime();

  const elapsed = Math.max(
    0,
    currentTime - trackingStart
  );

  const secondsRemaining = isCompleted
    ? 0
    : Math.max(
        0,
        Math.ceil(
          (STEP_DURATION -
            (elapsed % STEP_DURATION)) / 1000
        )
      );

  return (
    <div className="tracking-wrapper">
        <div className="tracking-page">

        {/* Cabeçalho */}

        <div className="checkout-header">

          <button
            type="button"
            className="checkout-back"
            onClick={() => navigate("/delivery")}
          >
            <ArrowLeftOutlined />
            Voltar ao Delivery
          </button>

          <h1>Acompanhe seu pedido</h1>

          <p>
            Confira cada etapa da preparação
            do seu pedido.
          </p>

        </div>

        <div className="checkout-container">

          <div className="checkout-details">

            {/* Status principal */}

            <section className="checkout-card">

              <div className="tracking-order-header">

                <div className="tracking-order-id">

                  <span>Número do pedido</span>

                  <strong>{order.id}</strong>

                </div>

                <div className="tracking-status-badge">

                  {currentStatus.title}

                </div>

              </div>

              <div className="checkout-divider"></div>

              <div
                className="tracking-current-status"
                key={currentStep}
                aria-live="polite"
              >

                <div
                  className={`tracking-main-icon ${
                    isCompleted ? "finished" : ""
                  }`}
                >
                  <CurrentIcon />
                </div>

                <h2>{currentStatus.title}</h2>

                <p>{currentStatus.description}</p>

                {!isCompleted && (

                  <div className="tracking-estimate">

                    <ClockCircleOutlined />

                    <span>
                      Previsão simulada
                    </span>

                    <strong>
                      {currentStatus.time}
                    </strong>

                  </div>

                )}

                {isCompleted && (

                  <div className="tracking-completed-message">

                    <CheckCircleOutlined />

                    Pedido concluído com sucesso!

                  </div>

                )}

              </div>

              {/* Barra de progresso */}

              <div className="tracking-progress-header">

                <span>Progresso do pedido</span>

                <strong>
                  {Math.round(progress)}%
                </strong>

              </div>

              <div
                className="tracking-progress"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progress)}
                aria-label="Progresso do pedido"
              >

                <div
                  className="tracking-progress-fill"
                  style={{
                    width: `${progress}%`,
                  }}
                ></div>

              </div>

            </section>

            {/* Linha do tempo */}

            <section className="checkout-card">

              <h2>
                <ClockCircleOutlined />
                Status do pedido
              </h2>

              <div className="tracking-timeline">

                {steps.map((step, index) => {

                  const StepIcon = step.icon;

                  const completed =
                    index < currentStep ||
                    (isCompleted &&
                      index === currentStep);

                  const active =
                    index === currentStep &&
                    !isCompleted;

                  return (

                    <div
                      key={step.status}
                      className={`tracking-timeline-item ${
                        completed ? "completed" : ""
                      } ${
                        active ? "active" : ""
                      }`}
                    >

                      <div className="tracking-timeline-icon">

                        {completed ? (
                          <CheckOutlined />
                        ) : (
                          <StepIcon />
                        )}

                      </div>

                      <div className="tracking-timeline-content">

                        <strong>{step.title}</strong>

                        <p>{step.description}</p>

                        {active && (

                          <span className="tracking-current-label">
                            Etapa atual
                          </span>

                        )}

                        {completed && (

                          <span className="tracking-done-label">
                            Concluído
                          </span>

                        )}

                      </div>

                      {completed && (

                        <CheckCircleOutlined
                          className="tracking-check"
                        />

                      )}

                    </div>

                  );

                })}

              </div>

            </section>

            {/* Controles da demonstração */}

            <section className="checkout-card">

              <h2>
                <ExperimentOutlined />
                Modo demonstração
              </h2>

              <p className="tracking-demo-description">

                Os status são atualizados automaticamente
                a cada 12 segundos para demonstrar
                o funcionamento do sistema.

              </p>

              {!isCompleted && (

                <div className="tracking-countdown">

                  <ClockCircleOutlined />

                  Próxima etapa em aproximadamente{" "}

                  <strong>
                    {secondsRemaining}s
                  </strong>

                </div>

              )}

              <div className="tracking-demo-actions">

                <button
                  type="button"
                  className="tracking-next-button"
                  onClick={nextStatus}
                  disabled={isCompleted}
                >

                  Simular próximo status

                  <ArrowRightOutlined />

                </button>

                <button
                  type="button"
                  className="tracking-reset-button"
                  onClick={restartSimulation}
                >

                  Reiniciar simulação

                </button>

              </div>

            </section>

          </div>

          {/* Detalhes do pedido */}

          <aside className="checkout-summary">

            <section className="checkout-card">

              <h2>Detalhes do pedido</h2>

              <div className="checkout-products">

                {order.products.map((product) => (

                  <div
                    className="checkout-product"
                    key={product.id}
                  >

                    <img
                      src={product.img}
                      alt={product.name}
                    />

                    <div className="checkout-product-info">

                      <p>{product.name}</p>

                      <small>
                        Quantidade: {product.count}
                      </small>

                      <strong>

                        {formatCurrency(
                          product.price * product.count
                        )}

                      </strong>

                    </div>

                  </div>

                ))}

              </div>

              <div className="checkout-divider"></div>

              <div className="tracking-delivery">

                {order.deliveryType === "entrega" ? (
                  <CarOutlined />
                ) : (
                  <ShopOutlined />
                )}

                <div>

                  <strong>

                    {order.deliveryType === "entrega"
                      ? "Entrega em domicílio"
                      : "Retirada no restaurante"}

                  </strong>

                  <small>

                    {isCompleted
                      ? "Pedido concluído"
                      : currentStatus.time}

                  </small>

                </div>

              </div>

              <div className="checkout-divider"></div>

              <div className="checkout-summary-line">

                <span>Subtotal</span>

                <span>
                  {formatCurrency(order.subtotal)}
                </span>

              </div>

              <div className="checkout-summary-line">

                <span>Taxa de entrega</span>

                <span>

                  {order.deliveryFee
                    ? formatCurrency(order.deliveryFee)
                    : "Grátis"}

                </span>

              </div>

              <div className="checkout-divider"></div>

              <div className="checkout-total">

                <span>Total do pedido</span>

                <strong>
                  {formatCurrency(order.total)}
                </strong>

              </div>

              <div className="checkout-divider"></div>

              <div className="checkout-summary-line">

                <span>Forma de pagamento</span>

                <strong>
                  {paymentNames[order.paymentMethod]}
                </strong>

              </div>

              {order.paymentMethod === "credito" && (

                <div className="checkout-summary-line">

                  <span>Parcelamento</span>

                  <strong>

                    {order.installments || 1}x
                    sem juros

                  </strong>

                </div>

              )}

              <div className="checkout-summary-line">

                <span>Status do pagamento</span>

                <strong className="tracking-payment-status">

                  {order.paymentStatus === "pending"
                    ? "No recebimento"
                    : "Aprovado"}

                </strong>

              </div>

              {order.change > 0 && (

                <div className="checkout-summary-line">

                  <span>Troco</span>

                  <strong>
                    {formatCurrency(order.change)}
                  </strong>

                </div>

              )}

              <button
                type="button"
                className="checkout-continue"
                onClick={() => navigate("/delivery")}
              >

                Realizar novo pedido

                <ArrowRightOutlined />

              </button>

              <div className="checkout-notice">

                <SafetyCertificateOutlined />

                <p>

                  Ambiente demonstrativo. Nenhuma
                  cobrança ou entrega real será
                  realizada.

                </p>

              </div>

            </section>

          </aside>

        </div>

      </div>
    </div>
  );
};

export default Acompanhamento;
