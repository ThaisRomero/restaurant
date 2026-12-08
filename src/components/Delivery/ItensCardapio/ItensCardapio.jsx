
import React from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeftOutlined,
  ShoppingOutlined,
} from "@ant-design/icons";

import itens from "../../../mocks/Products";
import categories from "../../../mocks/Categories";
import ItemBox from "./ItemBox/ItemBox";

import "./ItensCardapio.css";

const ItensCardapio = ({ count }) => {
  const { category } = useParams();

  const categoryName = (category || "").toLowerCase();

  const selectedCategory = categories.find(
    (item) =>
      item.category.toLowerCase() === categoryName
  );

  const listProducts = itens.filter(
    (item) =>
      item.category.toLowerCase() === categoryName
  );

  return (
    <div className="delivery-products-page">

      {/* Banner da categoria */}

      <section className="delivery-products-hero">

        <div className="delivery-products-hero-overlay">

          <span className="delivery-products-eyebrow">
            ENCANTO GASTRONOMIA • DELIVERY
          </span>

          <h1>
            {selectedCategory?.title ||
              "Categoria não encontrada"}
          </h1>

          <p>
            {selectedCategory?.catDescription ||
              "Explore as opções disponíveis em nosso menu."}
          </p>

        </div>

      </section>

      {/* Conteúdo principal */}

      <main className="delivery-products-main">

        <div className="delivery-products-container">

          {/* Navegação e quantidade de produtos */}

          <div className="delivery-products-toolbar">

            <Link
              to="/delivery"
              className="delivery-products-back"
            >

              <ArrowLeftOutlined />

              Voltar às categorias

            </Link>

            <span className="delivery-products-total">

              {listProducts.length}{" "}

              {listProducts.length === 1
                ? "produto disponível"
                : "produtos disponíveis"}

            </span>

          </div>

          {/* Título da seção */}

          <div className="delivery-products-heading">

            <h2>Escolha seu favorito</h2>

            <p>
              Selecione os produtos e adicione ao seu pedido.
            </p>

          </div>

          {/* Produtos */}

          {listProducts.length > 0 ? (

            <div className="delivery-products-grid">

              {listProducts.map((product) => (

                <ItemBox
                  key={product.id}
                  product={product}
                  countKart={count}
                />

              ))}

            </div>

          ) : (

            <div className="delivery-products-empty">

              <ShoppingOutlined />

              <h3>
                {selectedCategory
                  ? "Novidades em breve"
                  : "Categoria não encontrada"}
              </h3>

              <p>
                {selectedCategory
                  ? "Estamos preparando novas opções para esta categoria."
                  : "Selecione uma categoria válida em nosso menu."}
              </p>

              <Link
                to="/delivery"
                className="delivery-products-empty-button"
              >

                Explorar outras categorias

              </Link>

            </div>

          )}

        </div>

      </main>

    </div>
  );
};

export default ItensCardapio;
