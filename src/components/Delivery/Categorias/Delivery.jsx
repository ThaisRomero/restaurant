
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRightOutlined } from "@ant-design/icons";

import categories from "../../../mocks/Categories";

import "./Delivery.css";

const Delivery = () => {
  return (
    <div className="delivery-content">

      {/* Banner principal */}

      <section className="delivery-hero">

        <div className="delivery-hero-overlay">

          <div className="delivery-hero-content">

            <span className="delivery-hero-label">
              A EXPERIÊNCIA ENCANTO NA SUA CASA
            </span>

            <h1>Delivery</h1>

            <p>
              Sabores especiais, preparados com cuidado
              e entregues até você.
            </p>

          </div>

        </div>

      </section>

      {/* Categorias */}

      <section className="delivery-categories">

        <div className="delivery-categories-container">

          <div className="delivery-section-heading">

            <span>ESCOLHA SEU FAVORITO</span>

            <h2>Explore nosso menu</h2>

            <p>
              Encontre os melhores pratos e bebidas
              selecionando uma das nossas categorias.
            </p>

          </div>

          <div className="delivery-categories-grid">

            {categories.map((item) => (

              <Link
                key={item.category}
                to={`/delivery/produtos/${item.category}`}
                className="delivery-category-card"
                aria-label={`Explorar categoria ${item.label}`}
              >

                <div className="delivery-category-image">

                  <img
                    src={item.img}
                    alt={item.label}
                    loading="lazy"
                  />

                </div>

                <div className="delivery-category-info">

                  <h3>{item.label || item.title || item.category}</h3>

                  <span className="delivery-category-arrow">
                    <ArrowRightOutlined />
                  </span>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>

    </div>
  );
};

export default Delivery;
