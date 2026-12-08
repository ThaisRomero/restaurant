
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import itens from "../../../mocks/Products";

import {
  DeleteOutlined,
  PlusOutlined,
  MinusOutlined,
  ShoppingCartOutlined,
  ArrowRightOutlined,
  ArrowLeftOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";

const Cart = ({ count }) => {
  const navigate = useNavigate();

  const [, setRefresh] = useState(0);

  // Recupera os produtos armazenados no localStorage.
  const listProducts = [];

  itens.forEach((item) => {
    const storage = localStorage.getItem(item.id);

    if (storage) {
      const productStorage = JSON.parse(storage);

      listProducts.push({
        ...productStorage,
        id: item.id,
      });
    }
  });

  // Calcula o valor total dos produtos.
  const totalValues = listProducts.reduce(
    (total, product) => total + product.price * product.count,
    0
  );

  // Calcula a quantidade total de itens.
  const totalItems = listProducts.reduce(
    (total, product) => total + product.count,
    0
  );

  // Formata os valores em reais.
  function formatCurrency(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  }

  // Atualiza o carrinho e o contador da NavBar.
  function updateCart() {
    setRefresh((previous) => previous + 1);

    if (typeof count === "function") {
      count();
    }
  }

  // Remove todos os produtos do carrinho.
  function deleteKart() {
    const confirmDelete = window.confirm(
      "Deseja remover todos os produtos do carrinho?"
    );

    if (!confirmDelete) return;

    itens.forEach((item) => {
      localStorage.removeItem(item.id);
    });

    sessionStorage.removeItem("encanto_checkout");

    updateCart();
  }

  // Remove um produto individualmente.
  function deleteItem(product) {
    localStorage.removeItem(product.id);

    sessionStorage.removeItem("encanto_checkout");

    updateCart();
  }

  // Aumenta ou diminui a quantidade de um produto.
  function changeQuantity(product, change) {
    const newQuantity = product.count + change;

    if (newQuantity < 1) return;

    const updatedProduct = {
      ...product,
      count: newQuantity,
    };

    localStorage.setItem(
      product.id,
      JSON.stringify(updatedProduct)
    );

    sessionStorage.removeItem("encanto_checkout");

    updateCart();
  }

  // Direciona para a página de checkout.
  function finishOrder() {
    if (!listProducts.length) return;

    navigate("/delivery/checkout");
  }

  // Retorna ao menu Delivery.
  function continueShopping() {
    navigate("/delivery");
  }

    return (
    <div className="cart-page">
        <div className="page-cart">

        {/* Cabeçalho do carrinho */}

        <div className="cart-header">
          <h1>Meu carrinho</h1>

          <p>
            Revise seu pedido antes de continuar.
          </p>
        </div>

        <div className="container-cart">

          {/* Lista de produtos */}

          <div className="itens-in-cart">

            <div className="cart-items-header">
              <h2>Itens do pedido</h2>

              <span>
                {totalItems}{" "}
                {totalItems === 1 ? "item" : "itens"}
              </span>
            </div>

            {!listProducts.length ? (

              /* Carrinho vazio */

              <div className="empty-cart">

                <ShoppingCartOutlined />

                <h2>Seu carrinho está vazio</h2>

                <p>
                  Adicione seus pratos favoritos para
                  realizar um pedido.
                </p>

                <button
                  type="button"
                  className="continue-shopping"
                  onClick={continueShopping}
                >
                  <ArrowLeftOutlined />
                  Acessar Delivery
                </button>

              </div>

            ) : (

              <>

                {listProducts.map((product) => (

                  <div
                    className="item-choose"
                    key={product.id}
                  >

                    {/* Imagem do produto */}

                    <div className="img-choose">

                      <img
                        src={product.img}
                        alt={product.name}
                      />

                    </div>

                    {/* Informações do produto */}

                    <div className="dates-choose">

                      <div className="content-choose">
                        <h3>{product.name}</h3>
                      </div>

                      <div className="price-choose">

                        <p className="unit-price">
                          {formatCurrency(product.price)}
                          {" / unidade"}
                        </p>

                        <div className="product-bottom">

                          {/* Controle de quantidade */}

                          <div className="quantity-control">

                            <button
                              type="button"
                              aria-label="Diminuir quantidade"
                              disabled={product.count <= 1}
                              onClick={() =>
                                changeQuantity(product, -1)
                              }
                            >
                              <MinusOutlined />
                            </button>

                            <span>{product.count}</span>

                            <button
                              type="button"
                              aria-label="Aumentar quantidade"
                              onClick={() =>
                                changeQuantity(product, 1)
                              }
                            >
                              <PlusOutlined />
                            </button>

                          </div>

                          {/* Subtotal do produto */}

                          <p className="product-subtotal">
                            {formatCurrency(
                              product.count * product.price
                            )}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* Excluir produto */}

                    <button
                      type="button"
                      className="delete-item"
                      aria-label={`Remover ${product.name}`}
                      title="Remover produto"
                      onClick={() => deleteItem(product)}
                    >
                      <DeleteOutlined />
                    </button>

                  </div>

                ))}

                {/* Ações do carrinho */}

                <div className="cart-actions">

                  <button
                    type="button"
                    className="continue-shopping"
                    onClick={continueShopping}
                  >
                    <ArrowLeftOutlined />
                    Continuar comprando
                  </button>

                  <button
                    type="button"
                    className="clear-cart"
                    onClick={deleteKart}
                  >
                    <DeleteOutlined />
                    Limpar carrinho
                  </button>

                </div>

              </>

            )}

          </div>

          {/* Resumo do pedido */}

          <div className="box-right">

            <h2>Resumo do pedido</h2>

            <div className="box-count">

              <div className="summary-line">

                <span>Subtotal</span>

                <span>
                  {formatCurrency(totalValues)}
                </span>

              </div>

              <div className="summary-line">

                <span>Taxa de entrega</span>

                <span>A calcular</span>

              </div>

              <div className="summary-divider"></div>

              <div className="summary-total">

                <span>Total dos produtos</span>

                <strong>
                  {formatCurrency(totalValues)}
                </strong>

              </div>

              {/* Finalizar pedido */}

              <button
                type="button"
                className="finish-order"
                disabled={!listProducts.length}
                onClick={finishOrder}
              >
                Finalizar pedido
                <ArrowRightOutlined />
              </button>

              {/* Formas de pagamento */}

              <div className="payment-section">

                <p>Formas de pagamento aceitas</p>

                <div className="pay">

                  <div className="payment-option">
                    <div className="card-debito card-pay"></div>
                    <span>Débito</span>
                  </div>

                  <div className="payment-option">
                    <div className="card-credito card-pay"></div>
                    <span>Crédito</span>
                  </div>

                  <div className="payment-option">
                    <div className="card-dinheiro card-pay"></div>
                    <span>Dinheiro</span>
                  </div>

                  <div className="payment-option">
                    <div className="card-pix card-pay"></div>
                    <span>Pix</span>
                  </div>

                </div>

              </div>

              {/* Aviso de ambiente fictício */}

              <div className="demo-notice">

                <SafetyCertificateOutlined />

                <p>
                  Ambiente demonstrativo. Nenhuma
                  cobrança real será realizada.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;
