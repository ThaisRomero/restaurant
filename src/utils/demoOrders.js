
const ORDERS_KEY = "encanto_orders";

export const STEP_DURATION = 12000;

// Nomes das formas de pagamento.
export const paymentNames = {
  pix: "Pix",
  credito: "Cartão de crédito",
  debito: "Cartão de débito",
  dinheiro: "Dinheiro",
};

// Formata valores monetários.
export function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Recupera os pedidos armazenados.
export function getOrders() {
  try {
    const orders = JSON.parse(
      localStorage.getItem(ORDERS_KEY) || "[]"
    );

    if (!Array.isArray(orders)) {
      return [];
    }

    return orders.sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );

  } catch {
    return [];
  }
}

// Busca um pedido pelo identificador.
export function getOrder(id) {
  return getOrders().find(
    (order) => order.id === id
  );
}

// Define as etapas conforme o tipo de recebimento.
export function getStatuses(deliveryType) {
  if (deliveryType === "retirada") {
    return [
      "confirmed",
      "preparing",
      "ready",
      "completed",
    ];
  }

  return [
    "confirmed",
    "preparing",
    "ready",
    "delivering",
    "completed",
  ];
}

// Calcula o índice da etapa atual.
export function calculateStep(
  order,
  currentTime = Date.now()
) {
  if (!order) {
    return 0;
  }

  const statuses = getStatuses(order.deliveryType);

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

  return Math.min(
    Math.max(calculatedStep, savedStep, 0),
    statuses.length - 1
  );
}

// Retorna o status atualizado do pedido.
export function getOrderStatus(
  order,
  currentTime = Date.now()
) {
  if (!order) {
    return "confirmed";
  }

  const statuses = getStatuses(order.deliveryType);

  const currentStep = calculateStep(
    order,
    currentTime
  );

  return statuses[currentStep];
}

// Traduz os status para português.
export function getStatusLabel(status, deliveryType) {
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

// Atualiza um pedido no armazenamento.
export function updateOrder(updatedOrder) {
  const orders = getOrders().map((order) =>
    order.id === updatedOrder.id
      ? updatedOrder
      : order
  );

  localStorage.setItem(
    ORDERS_KEY,
    JSON.stringify(orders)
  );

  return updatedOrder;
}
