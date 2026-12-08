
import React from "react";
import "./Cardapio.css";
import itens from "../../mocks/Products.js";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import { formatProductPrice } from "../../utils/demoFavorites";

const categories = [
  ["carnes", "Carnes"],
  ["DoMar", "Do Mar"],
  ["vegetariano", "Vegetariano"],
  ["sobremesas", "Sobremesas"],
  ["SemAlcool", "Sem álcool"],
  ["Drinks", "Drinks"],
];

export default function Cardapio() {
  return (
    <div className="cardapio-page">
      <div className="cardapio-content">
        <div className="containerFood">

          <div className="cardapio-header">
            <span>Encanto Gastronomia</span>

            <h1>Cardápio</h1>

            <p>
              Sabores cuidadosamente selecionados para
              tornar cada momento especial.
            </p>
          </div>

          {categories.map(([category, title]) => (
            <React.Fragment key={category}>

              <div className="foodCategory">
                <h2>{title}</h2>
              </div>

              {itens
                .filter(
                  (item) =>
                    item.category.toLowerCase() ===
                    category.toLowerCase()
                )
                .map((item, index) => {

                  const image = (
                    <div className="menu-dish-image">
                      <img
                        src={item.img}
                        alt={item.name}
                        loading="lazy"
                      />

                      <FavoriteButton product={item} />
                    </div>
                  );

                  return (
                    <div
                      key={item.id}
                      className={
                        index % 2 === 0
                          ? "align-left"
                          : "align-right"
                      }
                    >

                      {index % 2 === 0 && image}

                      <div className="menu-dish-info">

                        <h3>{item.name}</h3>

                        <p>{item.description}</p>

                        <span className="menu-dish-price">
                          {formatProductPrice(item.price)}
                        </span>

                      </div>

                      {index % 2 !== 0 && image}

                    </div>
                  );
                })}

            </React.Fragment>
          ))}

        </div>
      </div>
    </div>
  );
}
