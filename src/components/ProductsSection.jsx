import { useState } from 'react'

const PRODUCTS = [
  {
    id: 'capa',
    name: 'Softie Case',
    subtitle: 'Para iPhone',
    description: 'Capa em Burel 100% lã natural com estrutura em PLA. Protecção total, textura única.',
    price: '50€',
    colors: [
      { label: 'Cinza',   hex: '#7a7a72', img: '/images/1.jpeg' },
      { label: 'Natural', hex: '#e8e4dc', img: '/images/2.jpeg' },
      { label: 'Preto',   hex: '#1a1a1a', img: '/images/3.jpeg' },
      { label: 'Rosa',    hex: '#e0a8b4', img: '/images/4.jpeg' },
      { label: 'Amarelo', hex: '#d4c050', img: '/images/5.jpeg' },
      { label: 'Azul',    hex: '#8ab4cc', img: '/images/6.jpeg' },
    ],
  },
  {
    id: 'sleeve',
    name: 'Softie Sleeve',
    subtitle: 'Para MacBook',
    description: 'Mala para MacBook em Burel da Serra da Estrela. Protecção inteligente com camada em cortiça.',
    price: '80€',
    colors: [
      { label: 'Rosa',    hex: '#e0a8b4', img: '/images/21.jpeg' },
      { label: 'Cinza',   hex: '#7a7a72', img: '/images/22.jpeg' },
      { label: 'Preto',   hex: '#1a1a1a', img: '/images/23.jpeg' },
      { label: 'Natural', hex: '#e8e4dc', img: '/images/24.jpeg' },
      { label: 'Azul',   hex: '#8ab4cc', img: '/images/25.jpeg' },
    ],
  },
  {
    id: 'tapete',
    name: 'Softie Desk Mat',
    subtitle: 'Para rato',
    description: 'Tapete de secretária em Burel da Serra da Estrela. Natural, térmico e respirável.',
    price: '30€',
    colors: [
      { label: 'Cinza',   hex: '#7a7a72', img: '/images/11.png' },
      { label: 'Rosa',    hex: '#e0a8b4', img: '/images/12.png' },
      { label: 'Preto',   hex: '#1a1a1a', img: '/images/13.png' },
      { label: 'Natural', hex: '#e8e4dc', img: '/images/14.png' },
    ],
  },
]

function ProductCard({ product, index }) {
  const [active, setActive] = useState(0)
  const color = product.colors[active]

  return (
    <div className={`product-card reveal reveal-delay-${index + 1}`}>
      <div className="product-card-img-wrap">
        <img
          src={color.img}
          alt={`${product.name} — ${color.label}`}
          className="product-card-img"
        />
      </div>
      <div className="product-card-body">
        <div className="product-card-top">
          <div>
            <p className="product-card-subtitle">{product.subtitle}</p>
            <h3 className="product-card-name">{product.name}</h3>
          </div>
          <span className="product-card-price">{product.price}</span>
        </div>
        <p className="product-card-desc">{product.description}</p>
        <div className="product-card-swatches">
          {product.colors.map((c, i) => (
            <button
              key={c.label}
              className={`product-swatch${active === i ? ' active' : ''}`}
              style={{ background: c.hex }}
              onClick={() => setActive(i)}
              title={c.label}
            />
          ))}
        </div>
        <button className="btn-primary product-card-cta">Encomendar</button>
      </div>
    </div>
  )
}

export default function ProductsSection() {
  return (
    <section className="products-section" id="produtos">
      <div className="products-inner">
        <span className="section-eyebrow reveal">A nossa coleção</span>
        <h2 className="section-title reveal reveal-delay-1">
          Escolhe o teu<br /><em>Softie Burel.</em>
        </h2>
        <div className="products-grid">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
