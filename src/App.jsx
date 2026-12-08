
import {
  Route,
  Routes,
  Navigate,
} from "react-router-dom";

import { useState } from "react";

import "./App.css";

import NavBar from "./components/NavBar/NavBar";
import Home from "./components/Home/Home";
import OsChefs from "./components/OsChefs/OsChefs";
import Cardapio from "./components/Cardapio/Cardapio";
import AreaCliente from "./components/AreaCliente/AreaCliente";
import Delivery from "./components/Delivery/Categorias/Delivery";
import Footer from "./components/Footer/Footer";
import ItensCardapio from "./components/Delivery/ItensCardapio/ItensCardapio";
import Cart from "./components/Delivery/Cart/Cart";
import Checkout from "./components/Delivery/Checkout/Checkout";
import Pagamento from "./components/Delivery/Pagamento/Pagamento";
import Acompanhamento from "./components/Delivery/Acompanhamento/Acompanhamento";
import Cadastro from "./components/AreaCliente/Cadastro/Cadastro";
import Casa from "./components/Casa/Casa";
import Painel from "./components/AreaCliente/Painel/Painel";

function App() {
  const [countItens, setCountItens] = useState(0);

  function changeValueItensCountKart() {
    setCountItens((previous) => previous + 1);
  }

  return (
    <div className="App">

      <NavBar countItens={countItens} />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/chefs"
          element={<OsChefs />}
        />

        <Route
          path="/cardapio"
          element={<Cardapio />}
        />

        <Route
          path="/delivery"
          element={<Delivery />}
        />

        <Route
          path="/delivery/produtos/:category"
          element={
            <ItensCardapio
              count={changeValueItensCountKart}
            />
          }
        />

        <Route
          path="/delivery/carrinho"
          element={
            <Cart count={changeValueItensCountKart} />
          }
        />

        <Route
          path="/delivery/checkout"
          element={<Checkout />}
        />

        <Route
          path="/delivery/pagamento"
          element={
            <Pagamento
              count={changeValueItensCountKart}
            />
          }
        />

        <Route
          path="/delivery/acompanhamento/:id"
          element={<Acompanhamento />}
        />

        <Route
          path="/casa"
          element={<Casa />}
        />

        <Route
          path="/area_do_cliente"
          element={<AreaCliente />}
        />

        <Route
          path="/area_do_cliente/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/area_do_cliente/painel"
          element={
            <Painel
              count={changeValueItensCountKart}
            />
          }
        />

        <Route
          path="/area_do_cliente/painel/dashboard"
          element={
            <Navigate
              to="/area_do_cliente/painel"
              replace
            />
          }
        />

      </Routes>

      <Footer />

    </div>
  );
}

export default App;
