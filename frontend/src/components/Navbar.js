import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">TODO</Link>

        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li><Link className="nav-link" to="/">Főoldal</Link></li>
            <li><Link className="nav-link" to="/todos">Teendők</Link></li>
            <li><Link className="nav-link" to="/about">Rólunk</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;