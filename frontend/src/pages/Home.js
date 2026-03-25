import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

function Home() {
  return (
    <div className="home-container">
      <img src={logo} width="120" alt="logo" />
      <h1 className="home-title">TODO App</h1>

      <div className="home-buttons mt-4">
        <Link to="/todos" className="btn btn-primary m-2">Teendők</Link>
        <Link to="/about" className="btn btn-secondary m-2">Rólunk</Link>
      </div>
    </div>
  );
}

export default Home;