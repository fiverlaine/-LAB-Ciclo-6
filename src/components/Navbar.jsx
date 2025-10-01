import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Início
        </NavLink>
        {/* links extras só pra demonstrar que apontam para rotas 404 */}
        <NavLink to="/sobre" className="nav-link">
          Sobre (exemplo)
        </NavLink>
        <NavLink to="/contato" className="nav-link">
          Contato (exemplo)
        </NavLink>
      </div>
    </nav>
  );
}
