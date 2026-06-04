export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <span className="nav-logo-text">Softie Burel</span>
      </div>
      <ul className="nav-links">
        <li><a href="#cores">Cores</a></li>
        <li><a href="#materiais">Materiais</a></li>
        <li><a href="#specs">Especificações</a></li>
        <li><a href="#sustentabilidade">Sustentabilidade</a></li>
      </ul>
      <button className="nav-cta">Encomendar</button>
    </nav>
  )
}
