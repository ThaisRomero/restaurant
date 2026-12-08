
import React, { useState } from "react";
import {
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  AppstoreOutlined,
  ShoppingOutlined,
  CalendarOutlined,
  HeartOutlined,
  UserOutlined,
  SafetyCertificateOutlined,
  LogoutOutlined,
} from "@ant-design/icons";

import "./Painel.css";

import Dashboard from "./Dashboard/Dashboard";
import Pedidos from "./Pedidos/Pedidos";
import Favoritos from "./Favoritos/Favoritos";
import Reservas from "./Reservas/Reservas";
import Perfil from "./Perfil/Perfil";

import { readProfile } from "../../../utils/demoProfile";

const menuItems = [
  {
    id: "DASHBOARD",
    name: "Dashboard",
    icon: AppstoreOutlined,
  },
  {
    id: "PEDIDOS",
    name: "Pedidos",
    icon: ShoppingOutlined,
  },
  {
    id: "RESERVAS",
    name: "Reservas",
    icon: CalendarOutlined,
  },
  {
    id: "FAVORITOS",
    name: "Favoritos",
    icon: HeartOutlined,
  },
  {
    id: "PERFIL",
    name: "Perfil",
    icon: UserOutlined,
  },
];

// Recupera a sessão demonstrativa.

function getSession() {
  try {
    const session = JSON.parse(
      sessionStorage.getItem("encanto_session")
    );

    return session?.id === "encanto-demo" &&
      session?.simulated === true
      ? session
      : null;

  } catch {
    return null;
  }
}

export default function Painel({ count }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [session, setSession] = useState(getSession);
  const [profile, setProfile] = useState(readProfile);

  const [showtab, setShowtab] = useState(() =>
    menuItems.some(
      (item) => item.id === location.state?.tab
    )
      ? location.state.tab
      : "DASHBOARD"
  );

  // Encerra a sessão demonstrativa.

  function handleLogout() {
    sessionStorage.removeItem("encanto_session");

    setSession(null);

    navigate("/area_do_cliente", {
      replace: true,
    });
  }

  // Impede o acesso ao painel sem uma sessão.

  if (!session) {
    return (
      <Navigate to="/area_do_cliente" replace />
    );
  }

  return (
    <div className="painel-wrapper">

      <div className="painel-area">

        <div className="painel-container">

          {/* Cabeçalho do painel */}

          <div className="painel-header">

            <div className="painel-welcome">

              <div className="painel-avatar">
                <UserOutlined />
              </div>

              <div>

                <span className="painel-welcome-label">
                  ÁREA DO CLIENTE
                </span>

                <h1>Minha área</h1>

                <p>
                  Bem-vindo(a) de volta,{" "}
                  {profile?.nome || session.name}!
                </p>

              </div>

            </div>

            <div className="painel-header-actions">

              <div className="painel-demo-badge">
                <SafetyCertificateOutlined />
                Ambiente demonstrativo
              </div>

              <button
                type="button"
                className="painel-logout-button"
                onClick={handleLogout}
              >
                <LogoutOutlined />
                Sair
              </button>

            </div>

          </div>

          {/* Menu de navegação */}

          <nav
            className="dashboard-menu"
            aria-label="Menu da área do cliente"
          >

            <ul>

              {menuItems.map((item) => {
                const MenuIcon = item.icon;

                return (
                  <li key={item.id}>

                    <button
                      type="button"
                      className={`painel-tab-button ${
                        showtab === item.id
                          ? "painel-tab-active"
                          : ""
                      }`}
                      onClick={() => setShowtab(item.id)}
                      aria-pressed={showtab === item.id}
                    >

                      <MenuIcon />

                      <span>{item.name}</span>

                    </button>

                  </li>
                );
              })}

            </ul>

          </nav>

          {/* Conteúdo das abas */}

          <main className="dash-content">

            {showtab === "DASHBOARD" && (
              <Dashboard onSelectTab={setShowtab} />
            )}

            {showtab === "PEDIDOS" && (
              <Pedidos count={count} />
            )}

            {showtab === "RESERVAS" && (
              <Reservas />
            )}

            {showtab === "FAVORITOS" && (
              <Favoritos count={count} />
            )}

            {showtab === "PERFIL" && (
              <Perfil onProfileChange={setProfile} />
            )}

          </main>

        </div>

      </div>

    </div>
  );
}
