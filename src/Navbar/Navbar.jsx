import "./Navbar.css"
import Logo from "../assets/Logo/logo blanco_Mesa de trabajo 1.png"

export const Navbar = () => {
  return (
    <>
      <header className="premium-header">
        <div className="header-container">
          {/* Logo */}
          <div className="logo-wrapper">
            <img src={Logo} alt="Logo" />
          </div>

          {/* Buscador */}
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Buscar productos..." />
            <i className="fa-solid fa-magnifying-glass search-icon"></i>
          </form>

          {/* Iconos de la derecha */}
          <div className="icons-wrapper">
            <button className="icon-btn" aria-label="Carrito de compras">
              <i className="fa-solid fa-cart-shopping"></i>
            </button>
            <button className="icon-btn" aria-label="Mi perfil">
              <i className="fa-solid fa-user"></i>
            </button>
          </div>
        </div>
      </header>

      <nav className="premium-nav">
        <ul className="nav-list">
          <li className="nav-item">Celulares</li>
          <li className="nav-item">Consolas</li>
          <li className="nav-item">Electrodomésticos</li>
          <li className="nav-item">Parlantes</li>
        </ul>
      </nav>
    </>
  )
}