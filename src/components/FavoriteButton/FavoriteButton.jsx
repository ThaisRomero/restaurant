import React from "react";

import {
  HeartOutlined,
  HeartFilled,
} from "@ant-design/icons";

import { useFavorites } from "../../utils/demoFavorites";

import "./FavoriteButton.css";

export default function FavoriteButton({ product }) {
  const { ids, toggle } = useFavorites();

  const active = ids.includes(product.id);

  const label = `${
    active
      ? "Remover dos favoritos"
      : "Adicionar aos favoritos"
  }: ${product.name}`;

  return (
    <button
      type="button"
      className={`encanto-favorite-button ${
        active ? "is-favorite" : ""
      }`}
      aria-label={label}
      title={label}
      aria-pressed={active}
      onPointerDown={(event) => {
        event.stopPropagation();
      }}
      onClick={(event) => {
        event.stopPropagation();
        toggle(product.id);
      }}
    >
      {active ? <HeartFilled /> : <HeartOutlined />}
    </button>
  );
}