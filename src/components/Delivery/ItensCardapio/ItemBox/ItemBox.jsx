
import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import {
  MinusOutlined,
  PlusOutlined,
  ShoppingCartOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

import FavoriteButton from "../../../FavoriteButton/FavoriteButton";

import {
  addProductToCart,
  formatProductPrice,
} from "../../../../utils/demoFavorites";

const ItemBox = ({ product, countKart }) => {
  const [count, setCount] = useState(0);
  const [showAlert, setShowAlert] = useState(false);

  const timer = useRef(null);

  // Limpa o temporizador ao desmontar o componente.
  useEffect(() => {
    return () => clearTimeout(timer.current);
  }, []);

  function addToCart() {
    if (count <= 0) return;

    addProductToCart(product, count);

    countKart?.();

    setShowAlert(true);

    // Reinicia a quantidade após adicionar ao carrinho.
    setCount(0);

    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setShowAlert(false);
    }, 2500);
  }

  return (
    <article className="delivery-product-card">

      {/* Imagem e favoritos */}

      <div className="delivery-product-image">

        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
        />

        <div className="delivery-product-favorite">

          <FavoriteButton product={product} />

        </div>

      </div>

      {/* Informações do produto */}

      <div className="delivery-product-body">

        <div className="delivery-product-details">

          <h3>{product.name}</h3>

          <p>{product.description}</p>

        </div>

        {/* Preço */}

        <div className="delivery-product-price">

          <span>Valor unitário</span>

          <strong>
            {formatProductPrice(product.price)}
          </strong>

        </div>

        {/* Controles de quantidade */}

        <div className="delivery-product-controls">

          <div className="delivery-product-quantity">

            <button
              type="button"
              disabled={count <= 0}
              onClick={() =>
                setCount((previous) =>
                  Math.max(0, previous - 1)
                )
              }
              aria-label={`Diminuir quantidade de ${product.name}`}
            >

              <MinusOutlined />

            </button>

            <span aria-live="polite">
              {count}
            </span>

            <button
              type="button"
              onClick={() =>
                setCount((previous) => previous + 1)
              }
              aria-label={`Aumentar quantidade de ${product.name}`}
            >

              <PlusOutlined />

            </button>

          </div>

          <div className="delivery-product-subtotal">

            <span>Subtotal</span>

            <strong>
              {formatProductPrice(product.price * count)}
            </strong>

          </div>

        </div>

        {/* Adicionar ao carrinho */}

        <button
          type="button"
          className={`delivery-product-add ${
            showAlert ? "is-added" : ""
          }`}
          disabled={count <= 0 || showAlert}
          onClick={addToCart}
        >

          {showAlert ? (

            <>

              <CheckCircleOutlined />

              Adicionado ao carrinho!

            </>

          ) : (

            <>

              <ShoppingCartOutlined />

              Adicionar ao carrinho

            </>

          )}

        </button>

        <span
          className="delivery-product-announcement"
          role="status"
          aria-live="polite"
        >

          {showAlert
            ? "Produto adicionado ao carrinho com sucesso."
            : ""}

        </span>

      </div>

    </article>
  );
};

export default ItemBox;
