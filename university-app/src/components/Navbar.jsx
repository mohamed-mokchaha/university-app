import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end className="E">Accueil</NavLink>
      {" | "}
      <NavLink to="/etudiants" className="E">Étudiants</NavLink>
      {" | "}
      <NavLink to="/contact" className="E">Contact</NavLink>
    </nav>
  );
}

export default Navbar;