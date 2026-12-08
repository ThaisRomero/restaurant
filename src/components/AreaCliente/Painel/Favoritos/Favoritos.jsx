
import React, {
  useState,
  useEffect,
  useRef,
} from "react";

import {
  HeartOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";

import { useNavigate } from "react-router-dom";

import itens from "../../../../mocks/Products";

import FavoriteButton from "../../../FavoriteButton/FavoriteButton";

import {
  useFavorites,
  addProductToCart,
  formatProductPrice,
} from "../../../../utils/demoFavorites";

import "./Favoritos.css";

export default function Favoritos({ count }) {
  const { ids } = useFavorites();
  const navigate = useNavigate();

  const [notice, setNotice] = useState(null);

  const timer = useRef(null);

  // Limpa o temporizador ao sair da página.
  useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  // Recupera os produtos favoritos do catálogo.
  const products = itens.filter(
    (product) => ids.includes(product.id)
  );

  // Adiciona um produto favorito ao carrinho.
  function add(product) {
    clearTimeout(timer.current);

    try {
      addProductToCart(product);

      if (typeof count === "function") {
        count();
      }

      setNotice({
        error: false,
        text: `${product.name.trim()} adicionado ao carrinho.`,
      });

    } catch {
      setNotice({
        error: true,
        text: "Não foi possível adicionar o produto ao carrinho.",
      });
    }

    timer.current = setTimeout(() => {
      setNotice(null);
    }, 3500);
  }

  return (
    <div className="encanto-favorites">

      {/* Cabeçalho */}

      <h2>Meus favoritos</h2>

      <p>
        Seus pratos preferidos reunidos em um só lugar.
      </p>

      {/* Barra de ações */}

      <div className="favorites-toolbar">

        <span>
          {products.length}{" "}
          {products.length === 1
            ? "prato favorito"
            : "pratos favoritos"}
        </span>

        <button
          type="button"
          onClick={() => navigate("/delivery/carrinho")}
        >
          Ver carrinho
        </button>

      </div>

      {/* Mensagens de feedback */}

      <div
        role="status"
        aria-live="polite"
        className={`favorites-notice ${
          notice?.error ? "is-error" : ""
        }`}
      >
        {notice?.text}
      </div>

      {/* Lista vazia */}

      {products.length === 0 ? (

        <div className="favorites-empty">

          <HeartOutlined />

          <h3>Nenhum prato favorito</h3>

          <p>
            Explore nosso cardápio e salve seus
            pratos preferidos.
          </p>

          <button
            type="button"
            onClick={() => navigate("/cardapio")}
          >
            Explorar cardápio
          </button>

        </div>

      ) : (

        /* Lista de produtos favoritos */

        <div className="favorites-grid">

          {products.map((product) => (

            <article
              key={product.id}
              className="favorites-card"
            >

              <div className="favorites-image">

                <img
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                />

                <FavoriteButton product={product} />

              </div>

              <div className="favorites-info">

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <strong>
                  {formatProductPrice(product.price)}
                </strong>

                <button
                  type="button"
                  onClick={() => add(product)}
                >
                  <ShoppingCartOutlined />
                  {" "}Adicionar ao carrinho
                </button>

              </div>

            </article>

          ))}

        </div>

      )}

    </div>
  );
}
