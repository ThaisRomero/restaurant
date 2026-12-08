
import { useEffect, useState } from "react";

import itens from "../mocks/Products";

const KEY = "encanto_favorites";
const EVENT = "encanto:favorites";

// Recupera os favoritos armazenados no navegador.
export function getFavorites() {
  try {
    const ids = JSON.parse(
      localStorage.getItem(KEY) || "[]"
    );

    if (!Array.isArray(ids)) {
      return [];
    }

    // Remove duplicidades e produtos inexistentes.
    return [...new Set(ids.map(Number))].filter(
      (id) => itens.some((product) => product.id === id)
    );

  } catch {
    return [];
  }
}

// Hook personalizado para gerenciamento dos favoritos.
export function useFavorites() {
  const [ids, setIds] = useState(getFavorites);

  useEffect(() => {
    function sync() {
      setIds(getFavorites());
    }

    // Sincroniza os componentes e as abas do navegador.
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);

    sync();

    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Adiciona ou remove um produto dos favoritos.
  function toggle(id) {
    const productId = Number(id);

    const exists = itens.some(
      (product) => product.id === productId
    );

    if (!exists) {
      return;
    }

    const current = getFavorites();

    const updated = current.includes(productId)
      ? current.filter((item) => item !== productId)
      : [...current, productId];

    localStorage.setItem(
      KEY,
      JSON.stringify(updated)
    );

    // Notifica os componentes sobre a alteração.
    window.dispatchEvent(new Event(EVENT));
  }

  return { ids, toggle };
}

// Adiciona um produto ao carrinho.
export function addProductToCart(product, quantity = 1) {
  const amount = Number(quantity);

  if (
    !product ||
    !Number.isInteger(amount) ||
    amount < 1
  ) {
    return;
  }

  let previous;

  try {
    previous = JSON.parse(
      localStorage.getItem(String(product.id))
    );

  } catch {
    previous = null;
  }

  const count =
    previous?.name === product.name
      ? Math.max(0, Number(previous.count) || 0)
      : 0;

  const updatedProduct = {
    id: product.id,
    name: product.name,
    img: product.img,
    price: product.price,
    count: count + amount,
  };

  localStorage.setItem(
    String(product.id),
    JSON.stringify(updatedProduct)
  );
}

// Formata valores monetários no padrão brasileiro.
export function formatProductPrice(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
