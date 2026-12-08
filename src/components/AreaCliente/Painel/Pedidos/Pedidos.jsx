
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShoppingOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CalendarOutlined,
  CreditCardOutlined,
  CarOutlined,
  ShopOutlined,
  ReloadOutlined,
  ArrowRightOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

import itens from "../../../../mocks/Products";
import "./Pedidos.css";

const STEP_DURATION = 12000;

const paymentNames = {
  pix: "Pix",
  credito: "Cartão de crédito",
  debito: "Cartão de débito",
  dinheiro: "Dinheiro",
};

// Formatação de valores.
function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Recupera os pedidos armazenados.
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
      ? ["confirmed", "preparing", "ready", "completed"]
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

  const savedStep = statuses.indexOf(order.orderStatus);

  const currentStep = Math.min(
    Math.max(calculatedStep, savedStep, 0),
    statuses.length - 1
  );

  return statuses[currentStep];
}

// Traduz os status para exibição.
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

const Pedidos = ({ count }) => {
  const navigate = useNavigate();

  const [orders, setOrders] = useState(getOrders);
  const [filter, setFilter] = useState("todos");
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [feedback, setFeedback] = useState("");

  // Atualiza o histórico e os status automaticamente.
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders(getOrders());
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Acrescenta o status atualizado a cada pedido.
  const updatedOrders = orders.map((order) => ({
    ...order,
    currentStatus: getOrderStatus(order, currentTime),
  }));

  // Indicadores.
  const totalOrders = updatedOrders.length;

  const completedOrders = updatedOrders.filter(
    (order) => order.currentStatus === "completed"
  ).length;

  const activeOrders = totalOrders - completedOrders;

  // Filtra os pedidos conforme a opção selecionada.
  const filteredOrders = updatedOrders.filter((order) => {
    if (filter === "andamento") {
      return order.currentStatus !== "completed";
    }

    if (filter === "concluidos") {
      return order.currentStatus === "completed";
    }

    return true;
  });

  // Adiciona os produtos de um pedido anterior ao carrinho.
  function repeatOrder(order) {
    setFeedback("");

    const availableProducts = order.products
      .map((product) => ({
        product,
        catalogItem: itens.find(
          (item) => String(item.id) === String(product.id)
        ),
      }))
      .filter(({ catalogItem }) => catalogItem);

    if (!availableProducts.length) {
      setFeedback(
        "Os produtos deste pedido não estão mais disponíveis."
      );
      return;
    }

    const confirmed = window.confirm(
      "Deseja adicionar os produtos deste pedido ao seu carrinho atual?"
    );

    if (!confirmed) return;

    try {
      availableProducts.forEach(
        ({ product, catalogItem }) => {
          const storedProduct = localStorage.getItem(
            catalogItem.id
          );

          const currentProduct = storedProduct
            ? JSON.parse(storedProduct)
            : null;

          const updatedProduct = {
            ...product,
            ...catalogItem,
            id: catalogItem.id,
            count:
              Number(currentProduct?.count || 0) +
              Number(product.count),
          };

          localStorage.setItem(
            catalogItem.id,
            JSON.stringify(updatedProduct)
          );
        }
      );

      sessionStorage.removeItem("encanto_checkout");
      sessionStorage.removeItem("encanto_last_order");

      // Atualiza o contador da NavBar.
      if (typeof count === "function") {
        count();
      }

      if (
        availableProducts.length !== order.products.length
      ) {
        window.alert(
          "Alguns produtos não estão mais disponíveis. Os demais foram adicionados ao carrinho."
        );
      }

      navigate("/delivery/carrinho");
    } catch {
      setFeedback(
        "Não foi possível adicionar os produtos ao carrinho."
      );
    }
  }

  return (
    <div className="orders-page">

      {/* Cabeçalho */}

      <div className="orders-header">
        <h2>Histórico de pedidos</h2>

        <p>
          Consulte e acompanhe todos os seus pedidos.
        </p>
      </div>

      {/* Indicadores */}

      <div className="orders-indicators">

        <div className="orders-indicator">
          <div className="orders-indicator-icon">
            <ShoppingOutlined />
          </div>

          <div>
            <span>Total de pedidos</span>
            <strong>{totalOrders}</strong>
          </div>
        </div>

        <div className="orders-indicator">
          <div className="orders-indicator-icon">
            <ClockCircleOutlined />
          </div>

          <div>
            <span>Em andamento</span>
            <strong>{activeOrders}</strong>
          </div>
        </div>

        <div className="orders-indicator">
          <div className="orders-indicator-icon">
            <CheckCircleOutlined />
          </div>

          <div>
            <span>Concluídos</span>
            <strong>{completedOrders}</strong>
          </div>
        </div>

      </div>

      {/* Filtros */}

      <div className="orders-filters">

        {[
          {
            id: "todos",
            label: "Todos",
            count: totalOrders,
          },
          {
            id: "andamento",
            label: "Em andamento",
            count: activeOrders,
          },
          {
            id: "concluidos",
            label: "Concluídos",
            count: completedOrders,
          },
        ].map((item) => (

          <button
            type="button"
            key={item.id}
            className={`orders-filter-button ${
              filter === item.id ? "selected" : ""
            }`}
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}

            <span>{item.count}</span>
          </button>

        ))}

      </div>

      {feedback && (
        <div className="orders-feedback" role="alert">
          {feedback}
        </div>
      )}

      {/* Histórico vazio */}

      {!filteredOrders.length && (

        <div className="orders-empty">

          <ShoppingOutlined />

          <h3>
            {totalOrders === 0
              ? "Você ainda não realizou pedidos"
              : "Nenhum pedido nesta categoria"}
          </h3>

          <p>
            {totalOrders === 0
              ? "Explore nosso cardápio e experimente seus pratos favoritos."
              : "Selecione outro filtro para visualizar seus pedidos."}
          </p>

          <button
            type="button"
            className="orders-primary-button"
            onClick={() => {
              if (totalOrders === 0) {
                navigate("/delivery");
              } else {
                setFilter("todos");
              }
            }}
          >
            {totalOrders === 0
              ? "Explorar cardápio"
              : "Visualizar todos os pedidos"}

            <ArrowRightOutlined />
          </button>

        </div>

      )}

      {/* Lista de pedidos */}

      <div className="orders-list">

        {filteredOrders.map((order) => {

          const completed =
            order.currentStatus === "completed";

          const orderDate = new Date(order.createdAt);

          const totalItems = order.products.reduce(
            (total, product) =>
              total + Number(product.count),
            0
          );

          return (

            <article
              className="orders-card"
              key={order.id}
            >

              {/* Identificação do pedido */}

              <div className="orders-card-header">

                <div className="orders-identification">

                  <div className="orders-card-icon">
                    <ShoppingOutlined />
                  </div>

                  <div>

                    <h3>{order.id}</h3>

                    <div className="orders-date">

                      <span>
                        <CalendarOutlined />
                        {orderDate.toLocaleDateString("pt-BR")}
                      </span>

                      <span>
                        <ClockCircleOutlined />

                        {orderDate.toLocaleTimeString(
                          "pt-BR",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}

                      </span>

                    </div>

                  </div>

                </div>

                <span
                  className={`orders-status ${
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

              <div className="orders-divider"></div>

              {/* Produtos */}

              <div className="orders-products">

                {order.products.map((product) => (

                  <div
                    className="orders-product"
                    key={product.id}
                  >

                    <img
                      src={product.img}
                      alt={product.name}
                      loading="lazy"
                    />

                    <div className="orders-product-info">

                      <h4>{product.name}</h4>

                      <span>
                        {product.count}{" "}
                        {product.count === 1
                          ? "unidade"
                          : "unidades"}
                      </span>

                    </div>

                    <strong>
                      {formatCurrency(
                        product.price * product.count
                      )}
                    </strong>

                  </div>

                ))}

              </div>

              <div className="orders-divider"></div>

              {/* Informações do pedido */}

              <div className="orders-information">

                <div>

                  <span>Forma de pagamento</span>

                  <strong>
                    <CreditCardOutlined />

                    {paymentNames[order.paymentMethod] ||
                      "Não informado"}
                  </strong>

                </div>

                <div>

                  <span>Recebimento</span>

                  <strong>

                    {order.deliveryType === "entrega" ? (
                      <CarOutlined />
                    ) : (
                      <ShopOutlined />
                    )}

                    {order.deliveryType === "entrega"
                      ? "Entrega em domicílio"
                      : "Retirada no restaurante"}

                  </strong>

                </div>

                <div>

                  <span>Quantidade de itens</span>

                  <strong>
                    {totalItems}{" "}
                    {totalItems === 1 ? "item" : "itens"}
                  </strong>

                </div>

              </div>

              {/* Resumo financeiro */}

              <div className="orders-financial">

                <div>
                  <span>Subtotal</span>

                  <strong>
                    {formatCurrency(order.subtotal)}
                  </strong>
                </div>

                <div>
                  <span>Taxa de entrega</span>

                  <strong>
                    {order.deliveryFee
                      ? formatCurrency(order.deliveryFee)
                      : "Grátis"}
                  </strong>
                </div>

                <div className="orders-total">

                  <span>Total do pedido</span>

                  <strong>
                    {formatCurrency(order.total)}
                  </strong>

                </div>

              </div>

              {/* Ações */}

              <div className="orders-actions">

                <button
                  type="button"
                  className={
                    completed
                      ? "orders-secondary-button"
                      : "orders-primary-button"
                  }
                  onClick={() =>
                    navigate(
                      `/delivery/acompanhamento/${order.id}`
                    )
                  }
                >

                  {completed
                    ? "Ver detalhes"
                    : "Acompanhar pedido"}

                  <ArrowRightOutlined />

                </button>

                {completed && (

                  <button
                    type="button"
                    className="orders-primary-button"
                    onClick={() => repeatOrder(order)}
                  >

                    <ReloadOutlined />
                    Pedir novamente

                  </button>

                )}

              </div>

            </article>

          );

        })}

      </div>

      {/* Aviso */}

      <div className="orders-notice">

        <SafetyCertificateOutlined />

        <p>
          Ambiente demonstrativo. Os pedidos são fictícios
          e ficam armazenados apenas neste navegador.
        </p>

      </div>

    </div>
  );
};

export default Pedidos;
