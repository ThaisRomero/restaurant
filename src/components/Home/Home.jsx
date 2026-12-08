import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div id="page-home">
      <div className="container-home">

        <span className="home-subtitle">
          Uma experiência além do sabor
        </span>

        <h1>Momentos especiais começam à mesa.</h1>

        <p>
          Descubra sabores, experiências e o prazer
          da boa gastronomia.
        </p>

        <div className="home-actions">
          <Link to="/cardapio" className="home-btn-primary">
            Conheça nosso cardápio
          </Link>

          <Link to="/delivery" className="home-btn-secondary">
            Faça seu pedido
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Home;