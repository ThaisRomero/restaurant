
import React, { useState, useRef, useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import {
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  CheckCircleOutlined,
  CreditCardOutlined,
  QrcodeOutlined,
  DollarOutlined,
  SafetyCertificateOutlined,
  CloseCircleOutlined,
  LoadingOutlined,
  ShopOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";

import itens from "../../../mocks/Products";
import "../Checkout/Checkout.css";
import "./Pagamento.css";

const paymentMethods = [
  {
    id: "pix",
    name: "Pix",
    description: "Pagamento instantâneo",
    icon: "card-pix",
  },
  {
    id: "credito",
    name: "Cartão de crédito",
    description: "Pagamento com cartão",
    icon: "card-credito",
  },
  {
    id: "debito",
    name: "Cartão de débito",
    description: "Pagamento à vista",
    icon: "card-debito",
  },
  {
    id: "dinheiro",
    name: "Dinheiro",
    description: "Pagamento no recebimento",
    icon: "card-dinheiro",
  },
];

function readStorage(key) {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
}

function formatCurrency(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

const Pagamento = ({ count }) => {
  const navigate = useNavigate();

  const [orderData] = useState(() =>
    readStorage("encanto_checkout")
  );

  const [method, setMethod] = useState("pix");
  const [simulation, setSimulation] = useState("approved");
  const [status, setStatus] = useState("idle");
  const [installments, setInstallments] = useState(1);
  const [needChange, setNeedChange] = useState(false);
  const [cashValue, setCashValue] = useState("");
  const [error, setError] = useState("");

  const [confirmedOrder, setConfirmedOrder] = useState(() =>
    orderData ? null : readStorage("encanto_last_order")
  );

  const timerRef = useRef(null);
  const processingRef = useRef(false);

  const isProcessing = status === "processing";
  const total = orderData?.total || 0;
  const changeValue = Math.max(0, Number(cashValue) - total);

  // Cancela a simulação caso o usuário saia da página.
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
    };
  }, []);

  // Verifica se os produtos do carrinho continuam iguais.
  function cartIsValid() {
    if (!orderData?.products?.length) return false;

    try {
      const currentProducts = itens
        .map((item) => {
          const storage = localStorage.getItem(item.id);

          if (!storage) return null;

          return {
            ...JSON.parse(storage),
            id: item.id,
          };
        })
        .filter(Boolean);

      if (
        currentProducts.length !== orderData.products.length
      ) {
        return false;
      }

      return orderData.products.every((product) =>
        currentProducts.some(
          (current) =>
            current.id === product.id &&
            current.count === product.count &&
            current.price === product.price
        )
      );
    } catch {
      return false;
    }
  }

  function selectPayment(value) {
    if (isProcessing) return;

    setMethod(value);
    setError("");
    setStatus("idle");
    setSimulation("approved");
    setInstallments(1);
    setNeedChange(false);
    setCashValue("");
  }

  function finishPayment() {
    if (processingRef.current || confirmedOrder) return;

    setError("");

    if (!cartIsValid()) {
      setError(
        "Seu carrinho foi alterado. Volte ao carrinho e revise o pedido."
      );
      return;
    }

    if (
      method === "dinheiro" &&
      needChange &&
      (
        cashValue === "" ||
        !Number.isFinite(Number(cashValue)) ||
        Number(cashValue) < total
      )
    ) {
      setError(
        "Informe um valor igual ou superior ao total do pedido."
      );
      return;
    }

    processingRef.current = true;
    setStatus("processing");

    // Simula o tempo de processamento de uma transação.
    timerRef.current = setTimeout(() => {
      if (!cartIsValid()) {
        setStatus("idle");
        setError(
          "O carrinho foi alterado durante a operação. Revise seu pedido."
        );
        processingRef.current = false;
        return;
      }

      if (
        method !== "dinheiro" &&
        simulation === "declined"
      ) {
        setStatus("declined");
        processingRef.current = false;
        return;
      }

      const orderNumber =
        "ENC-" + Date.now().toString().slice(-9);

      const newOrder = {
        id: orderNumber,
        products: orderData.products,
        subtotal: orderData.subtotal,
        deliveryFee: orderData.deliveryFee,
        total: orderData.total,
        deliveryType: orderData.deliveryType,
        paymentMethod: method,
        installments:
          method === "credito" ? installments : 1,
        paymentStatus:
          method === "dinheiro"
            ? "pending"
            : "approved",
        orderStatus: "confirmed",
        change:
          method === "dinheiro" && needChange
            ? changeValue
            : 0,
        createdAt: new Date().toISOString(),
        simulated: true,
      };

      try {
        const storedHistory = JSON.parse(
          localStorage.getItem("encanto_orders") || "[]"
        );

        const history = Array.isArray(storedHistory)
          ? storedHistory
          : [];

        // Salva o histórico sem dados pessoais ou bancários.
        localStorage.setItem(
          "encanto_orders",
          JSON.stringify([newOrder, ...history])
        );

        sessionStorage.setItem(
          "encanto_last_order",
          JSON.stringify(newOrder)
        );

        // Limpa somente os produtos do carrinho.
        itens.forEach((item) => {
          localStorage.removeItem(item.id);
        });

        sessionStorage.removeItem("encanto_checkout");

        // Atualiza o contador da NavBar.
        if (typeof count === "function") {
          count();
        }

        setConfirmedOrder(newOrder);
        setStatus("approved");
      } catch {
        setError(
          "Não foi possível salvar o pedido neste navegador."
        );
        setStatus("idle");
      } finally {
        processingRef.current = false;
      }
    }, 1800);
  }

  // Proteção contra acesso direto sem checkout.
  if (!orderData && !confirmedOrder) {
    return (
      <Navigate to="/delivery/carrinho" replace />
    );
  }

  // Tela inicial de confirmação.
  if (confirmedOrder) {
    const selectedMethod = paymentMethods.find(
      (item) => item.id === confirmedOrder.paymentMethod
    );

    return (
      <div className="payment-wrapper">
    <div className="payment-page payment-confirmation-page">

          <div className="payment-success">

            <div className="payment-success-icon">
              <CheckCircleOutlined />
            </div>

            <h1>Pedido realizado com sucesso!</h1>

            <p>
              Obrigado por escolher o Encanto Gastronomia.
            </p>

            <div className="payment-order-number">
              <span>Número do pedido</span>
              <strong>{confirmedOrder.id}</strong>
            </div>

            <div className="payment-success-details">

              <div className="checkout-summary-line">
                <span>Valor total</span>

                <strong>
                  {formatCurrency(confirmedOrder.total)}
                </strong>
              </div>

              <div className="checkout-summary-line">
                <span>Forma de pagamento</span>

                <strong>{selectedMethod?.name}</strong>
              </div>

              <div className="checkout-summary-line">
                <span>Status do pagamento</span>

                <strong className="payment-status-text">
                  {confirmedOrder.paymentStatus === "pending"
                    ? "No recebimento"
                    : "Simulado e aprovado"}
                </strong>
              </div>

              <div className="checkout-summary-line">
                <span>Recebimento</span>

                <strong>
                  {confirmedOrder.deliveryType === "entrega"
                    ? "Entrega"
                    : "Retirada"}
                </strong>
              </div>

              <div className="checkout-summary-line">
                <span>Previsão simulada</span>

                <strong>
                  {confirmedOrder.deliveryType === "entrega"
                    ? "35 a 50 minutos"
                    : "20 a 30 minutos"}
                </strong>
              </div>

              {confirmedOrder.change > 0 && (
                <div className="checkout-summary-line">
                  <span>Troco</span>

                  <strong>
                    {formatCurrency(confirmedOrder.change)}
                  </strong>
                </div>
              )}

            </div>

            
<div className="payment-success-actions">

  <button
    type="button"
    className="checkout-continue"
    onClick={() =>
      navigate(
        `/delivery/acompanhamento/${confirmedOrder.id}`
      )
    }
  >
    Acompanhar meu pedido
    <ArrowRightOutlined />
  </button>

 <button
    type="button"
    className="payment-return-button"
    onClick={() => navigate("/delivery")}
>
    Voltar ao Delivery
</button>

</div>


            <div className="checkout-notice">
              <SafetyCertificateOutlined />

              <p>
                Este pedido é fictício. Nenhuma cobrança
                ou entrega real será realizada.
              </p>
            </div>

          </div>

        </div>
      </div>
    );
  }

  if (!cartIsValid()) {
    return (
      <Navigate to="/delivery/carrinho" replace />
    );
  }

  return (
    <div className="payment-wrapper">
    <div className="payment-page">

        <div className="checkout-header">

          <button
            type="button"
            className="checkout-back"
            disabled={isProcessing}
            onClick={() => navigate("/delivery/checkout")}
          >
            <ArrowLeftOutlined />
            Voltar aos dados de entrega
          </button>

          <h1>Pagamento</h1>

          <p>
            Escolha como deseja pagar seu pedido.
          </p>

        </div>

        {/* Indicador de etapas */}

        <div className="checkout-steps">

          <div className="checkout-step completed">
            <span><CheckOutlined /></span>
            <p>Carrinho</p>
          </div>

          <div className="checkout-step-line completed"></div>

          <div className="checkout-step completed">
            <span><CheckOutlined /></span>
            <p>Entrega</p>
          </div>

          <div className="checkout-step-line completed"></div>

          <div className="checkout-step active">
            <span>3</span>
            <p>Pagamento</p>
          </div>

          <div className="checkout-step-line"></div>

          <div className="checkout-step">
            <span>4</span>
            <p>Confirmação</p>
          </div>

        </div>

        <div className="checkout-container">

          <div className="checkout-details">

            {/* Aviso de demonstração */}

            <div className="payment-demo-alert">
              <SafetyCertificateOutlined />

              <div>
                <strong>Ambiente de demonstração</strong>

                <p>
                  Todas as transações são simuladas.
                  Nenhum dado bancário real é necessário.
                </p>
              </div>
            </div>

            {/* Formas de pagamento */}

            <section className="checkout-card">

              <h2>
                <CreditCardOutlined />
                Forma de pagamento
              </h2>

              <div className="payment-methods">

                {paymentMethods.map((item) => (

                  <label
                    key={item.id}
                    className={`payment-method ${
                      method === item.id ? "selected" : ""
                    }`}
                  >

                    <input
                      type="radio"
                      name="payment"
                      value={item.id}
                      checked={method === item.id}
                      disabled={isProcessing}
                      onChange={() =>
                        selectPayment(item.id)
                      }
                    />

                    <div
                      className={`card-pay ${item.icon}`}
                    ></div>

                    <div className="payment-method-info">
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </div>

                    {method === item.id && (
                      <CheckCircleOutlined
                        className="payment-selected-icon"
                      />
                    )}

                  </label>

                ))}

              </div>

            </section>

            {/* Pagamento via Pix */}

            {method === "pix" && (

              <section className="checkout-card">

                <h2>
                  <QrcodeOutlined />
                  Pagamento via Pix
                </h2>

                <div className="payment-pix-box">

                  <div className="payment-qr-container">
                    <QrcodeOutlined />
                  </div>

                  <span className="payment-demo-tag">
                    QR CODE ILUSTRATIVO
                  </span>

                  <strong>{formatCurrency(total)}</strong>

                  <p>
                    Este QR Code é apenas ilustrativo
                    e não pode ser utilizado para pagamentos.
                  </p>

                  <div className="payment-pix-code">
                    PIX-DEMO-ENCANTO-GASTRONOMIA
                  </div>

                  <small>
                    Nenhuma transferência será realizada.
                  </small>

                </div>

              </section>

            )}

            {/* Pagamento via cartão */}

            {(method === "credito" ||
              method === "debito") && (

              <section className="checkout-card">

                <h2>
                  <CreditCardOutlined />
                  Cartão demonstrativo
                </h2>

                <div className="payment-credit-card">

                  <div className="payment-card-top">
                    <CreditCardOutlined />
                    <span>ENCANTO</span>
                  </div>

                  <div className="payment-card-chip"></div>

                  <div className="payment-card-number">
                    4242 4242 4242 4242
                  </div>

                  <div className="payment-card-bottom">

                    <div>
                      <small>TITULAR</small>
                      <strong>CLIENTE TESTE</strong>
                    </div>

                    <div>
                      <small>VALIDADE</small>
                      <strong>12/30</strong>
                    </div>

                  </div>

                </div>

                <p className="payment-card-description">
                  Cartão fictício preenchido automaticamente
                  para demonstração.
                </p>

                {method === "credito" && (

                  <div className="checkout-field">

                    <label htmlFor="installments">
                      Parcelamento simulado
                    </label>

                    <select
                      id="installments"
                      className="payment-select"
                      value={installments}
                      disabled={isProcessing}
                      onChange={(event) =>
                        setInstallments(
                          Number(event.target.value)
                        )
                      }
                    >

                      {[1, 2, 3].map((number) => (

                        <option
                          key={number}
                          value={number}
                        >
                          {number}x de aproximadamente{" "}
                          {formatCurrency(total / number)}
                          {" sem juros"}
                        </option>

                      ))}

                    </select>

                  </div>

                )}

              </section>

            )}

            {/* Pagamento em dinheiro */}

            {method === "dinheiro" && (

              <section className="checkout-card">

                <h2>
                  <DollarOutlined />
                  Pagamento em dinheiro
                </h2>

                <p className="payment-card-description">
                  O pagamento será realizado no recebimento
                  ou na retirada do pedido fictício.
                </p>

                <label className="payment-change-option">

                  <input
                    type="checkbox"
                    checked={needChange}
                    disabled={isProcessing}
                    onChange={(event) => {
                      setNeedChange(event.target.checked);
                      setCashValue("");
                      setError("");
                    }}
                  />

                  Preciso de troco

                </label>

                {needChange && (

                  <div className="checkout-field">

                    <label htmlFor="cash-value">
                      Troco para quanto?
                    </label>

                    <input
                      id="cash-value"
                      type="number"
                      min={total.toFixed(2)}
                      step="0.01"
                      value={cashValue}
                      disabled={isProcessing}
                      placeholder="Ex.: 300,00"
                      onChange={(event) => {
                        setCashValue(event.target.value);
                        setError("");
                      }}
                    />

                    <div className="payment-change-result">
                      <span>Valor do troco</span>

                      <strong>
                        {formatCurrency(changeValue)}
                      </strong>
                    </div>

                  </div>

                )}

              </section>

            )}

            {/* Cenários de teste */}

            {method !== "dinheiro" && (

              <section className="checkout-card">

                <h2>Cenário de demonstração</h2>

                <p className="payment-card-description">
                  Escolha o resultado da transação para testar
                  o comportamento do sistema.
                </p>

                <div className="payment-test-options">

                  <label
                    className={`payment-test-option ${
                      simulation === "approved"
                        ? "approved-selected"
                        : ""
                    }`}
                  >

                    <input
                      type="radio"
                      name="simulation"
                      checked={simulation === "approved"}
                      disabled={isProcessing}
                      onChange={() => {
                        setSimulation("approved");
                        setStatus("idle");
                        setError("");
                      }}
                    />

                    <CheckCircleOutlined />
                    Pagamento aprovado

                  </label>

                  <label
                    className={`payment-test-option ${
                      simulation === "declined"
                        ? "declined-selected"
                        : ""
                    }`}
                  >

                    <input
                      type="radio"
                      name="simulation"
                      checked={simulation === "declined"}
                      disabled={isProcessing}
                      onChange={() => {
                        setSimulation("declined");
                        setStatus("idle");
                        setError("");
                      }}
                    />

                    <CloseCircleOutlined />
                    Pagamento recusado

                  </label>

                </div>

              </section>

            )}

          </div>

          {/* Resumo do pedido */}

          <aside className="checkout-summary">

            <section className="checkout-card">

              <h2>Resumo do pedido</h2>

              <div className="checkout-products">

                {orderData.products.map((product) => (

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

              <div className="payment-delivery-summary">

                {orderData.deliveryType === "entrega" ? (
                  <EnvironmentOutlined />
                ) : (
                  <ShopOutlined />
                )}

                <div>

                  <strong>
                    {orderData.deliveryType === "entrega"
                      ? "Entrega em domicílio"
                      : "Retirada no restaurante"}
                  </strong>

                  {orderData.deliveryType === "entrega" && (

                    <p>
                      {orderData.customer.rua},{" "}
                      {orderData.customer.numero}
                      {" - "}
                      {orderData.customer.bairro}
                    </p>

                  )}

                </div>

              </div>

              <div className="checkout-divider"></div>

              <div className="checkout-summary-line">
                <span>Subtotal</span>

                <span>
                  {formatCurrency(orderData.subtotal)}
                </span>
              </div>

              <div className="checkout-summary-line">
                <span>Taxa de entrega</span>

                <span>
                  {orderData.deliveryFee
                    ? formatCurrency(orderData.deliveryFee)
                    : "Grátis"}
                </span>
              </div>

              <div className="checkout-divider"></div>

              <div className="checkout-total">
                <span>Total do pedido</span>

                <strong>{formatCurrency(total)}</strong>
              </div>

              {status === "declined" && (

                <div
                  className="payment-error"
                  role="alert"
                >
                  <CloseCircleOutlined />

                  <div>
                    <strong>Pagamento recusado</strong>

                    <p>
                      Escolha outro cenário ou forma de
                      pagamento e tente novamente.
                    </p>
                  </div>
                </div>

              )}

              {error && (

                <div
                  className="payment-error"
                  role="alert"
                >
                  <CloseCircleOutlined />
                  <p>{error}</p>
                </div>

              )}

              <button
                type="button"
                className="checkout-continue"
                disabled={isProcessing}
                onClick={finishPayment}
              >

                {isProcessing ? (

                  <>
                    <LoadingOutlined spin />
                    Processando pedido...
                  </>

                ) : (

                  <>
                    {method === "dinheiro"
                      ? "Confirmar pedido"
                      : "Simular pagamento"}

                    <ArrowRightOutlined />
                  </>

                )}

              </button>

              <div className="checkout-notice">
                <SafetyCertificateOutlined />

                <p>
                  Ambiente demonstrativo. Nenhuma
                  cobrança real será realizada.
                </p>
              </div>

            </section>

          </aside>

        </div>

      </div>

      {/* Tela de processamento */}

      {isProcessing && (

        <div
          className="payment-processing-overlay"
          role="status"
          aria-live="polite"
        >

          <div className="payment-processing-modal">

            <LoadingOutlined spin />

            <h2>Processando seu pedido</h2>

            <p>
              Realizando a simulação da transação.
            </p>

            <div className="payment-progress-bar">
              <div></div>
            </div>

            <small>Ambiente demonstrativo</small>

          </div>

        </div>

      )}

    </div>
  );
};

export default Pagamento;
