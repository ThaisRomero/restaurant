
import React, { useEffect, useState } from "react";

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  ShoppingCartOutlined,
  MenuOutlined,
  CloseOutlined,
} from "@ant-design/icons";

import { Badge } from "antd";

import vetorNav from "../../assets/Images/nav_vetor.png";
import itens from "../../mocks/Products";

import "./NavBar.css";

// Links principais da navegação.
const menuItems = [
  { name: "Início", path: "/" },
  { name: "A Casa", path: "/casa" },
  { name: "Os Chefs", path: "/chefs" },
  { name: "Cardápio", path: "/cardapio" },
  { name: "Delivery", path: "/delivery" },
  {
    name: "Área do Cliente",
    path: "/area_do_cliente",
  },
];

// Recupera a quantidade total de produtos no carrinho.
function getCartTotal() {
  return itens.reduce((total, item) => {
    try {
      const storedItem = JSON.parse(
        localStorage.getItem(item.id)
      );

      const quantity = Number(storedItem?.count);

      if (
        Number.isFinite(quantity) &&
        quantity > 0
      ) {
        return total + quantity;
      }

      return total;
    } catch {
      return total;
    }
  }, 0);
}

const NavBar = ({ countItens }) => {
  const location = useLocation();

  const [totalItens, setTotalItens] =
    useState(getCartTotal);

  const [menuOpen, setMenuOpen] =
    useState(false);

  // Atualiza o contador do carrinho.
  useEffect(() => {
    setTotalItens(getCartTotal());
  }, [countItens, location.pathname]);

  // Sincroniza alterações realizadas em outras abas.
  useEffect(() => {
    function handleStorage() {
      setTotalItens(getCartTotal());
    }

    window.addEventListener(
      "storage",
      handleStorage
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorage
      );
    };
  }, []);

  // Fecha o menu ao navegar para outra página.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Fecha o menu ao pressionar ESC.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // Fecha o menu ao retornar para a versão desktop.
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1100) {
        setMenuOpen(false);
      }
    }

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="encanto-navbar">

      <div className="encanto-navbar-container">

        {/* Marca do restaurante */}

        <Link
          to="/"
          className="encanto-navbar-brand"
          onClick={closeMenu}
          aria-label="Encanto Gastronomia - Página inicial"
        >

          <img
            src={vetorNav}
            alt=""
            className="encanto-navbar-logo"
          />

          <span>
            Encanto Gastronomia
          </span>

        </Link>

        {/* Navegação principal */}

        <nav
          id="encanto-main-menu"
          className={`encanto-navbar-menu ${
            menuOpen ? "is-open" : ""
          }`}
          aria-label="Navegação principal"
        >

          <ul>

            {menuItems.map((item) => (

              <li key={item.path}>

                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `encanto-navbar-link ${
                      isActive ? "is-active" : ""
                    }`
                  }
                  onClick={closeMenu}
                >

                  {item.name}

                </NavLink>

              </li>

            ))}

          </ul>

        </nav>

        {/* Carrinho e menu mobile */}

        <div className="encanto-navbar-actions">

          <Link
            to="/delivery/carrinho"
            className="encanto-navbar-cart"
            onClick={closeMenu}
            aria-label={`Carrinho de compras: ${totalItens} itens`}
            title="Ver carrinho"
          >

            <Badge
              count={totalItens}
              showZero
              overflowCount={99}
            >

              <ShoppingCartOutlined />

            </Badge>

          </Link>

          <button
            type="button"
            className="encanto-navbar-toggle"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            aria-label={
              menuOpen
                ? "Fechar menu"
                : "Abrir menu"
            }
            aria-expanded={menuOpen}
            aria-controls="encanto-main-menu"
          >

            {menuOpen ? (
              <CloseOutlined />
            ) : (
              <MenuOutlined />
            )}

          </button>

        </div>

      </div>

    </header>
  );
};

export default NavBar;
