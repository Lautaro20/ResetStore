import "./Footer.css"
import Logo from "../assets/Logo/logo blanco_Mesa de trabajo 1.png"

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LOGO + DESC */}
        <div className="footer-brand">
          <img src={Logo} alt="Reset Store" className="footer-logo" />
          <p>
            Tecnología de última generación al mejor precio. 
            Calidad, confianza y envíos a todo el país.
          </p>
        </div>

        {/* LINKS 1 */}
        <div className="footer-links">
          <h3>Explorar</h3>
          <ul>
            <li>Celulares</li>
            <li>Consolas</li>
            <li>Accesorios</li>
            <li>Ofertas</li>
          </ul>
        </div>

        {/* LINKS 2 */}
        <div className="footer-links">
          <h3>Ayuda</h3>
          <ul>
            <li>Contacto</li>
            <li>Soporte</li>
            <li>Garantía</li>
            <li>Envíos</li>
          </ul>
        </div>

        {/* REDES */}
        <div className="footer-social">
          <h3>Seguinos</h3>
          <div className="icons">
            <span aria-label="Facebook">
              <i className="fa-brands fa-facebook-f"></i>
            </span>
            <span aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </span>
            <span aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </span>
          </div>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Reset Store. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}