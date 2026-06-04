export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/images/logo.png" alt="Softie Burel" className="footer-logo-img" />
          </div>
          <div className="footer-links">
            <div className="footer-links-col">
              <h5>Produto</h5>
              <ul>
                <li><a href="#cores">Cores</a></li>
                <li><a href="#materiais">Materiais</a></li>
                <li><a href="#specs">Especificações</a></li>
              </ul>
            </div>
            <div className="footer-links-col">
              <h5>Empresa</h5>
              <ul>
                <li><a href="#">Sobre nós</a></li>
                <li><a href="#">Sustentabilidade</a></li>
                <li><a href="#">Contacto</a></li>
              </ul>
            </div>
            <div className="footer-links-col">
              <h5>Comprar</h5>
              <ul>
                <li><a href="#">Encomendar</a></li>
                <li><a href="#">Envios</a></li>
                <li><a href="#">Devoluções</a></li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="footer-bottom">
          <span>© 2026 BurelCase. Feito com ♥ em Portugal.</span>
          <span>Política de privacidade · Termos e condições</span>
        </div>
      </div>
    </footer>
  )
}
