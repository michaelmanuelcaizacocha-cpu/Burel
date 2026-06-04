export default function Hero() {
  return (
    <section className="hero-editorial">
      <div className="hero-img-main">
        <img src="/images/hero.png" alt="Softie Burel — capa em PLA e Burel" />
        <div className="hero-img-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-eyebrow">PLA · Burel · Feito em Portugal</p>

        <h1 className="hero-title">
          Protege.<br />
          <em>Com estilo.</em>
        </h1>

        <p className="hero-subtitle">
          Uma capa única, impressa em PLA com exterior em Burel —
          o tecido de lã tradicional português que une durabilidade, textura e identidade.
        </p>

        <div className="hero-actions">
          <button className="btn-primary">Encomendar agora</button>
          <button className="btn-secondary">Ver modelos</button>
        </div>
      </div>
    </section>
  )
}
