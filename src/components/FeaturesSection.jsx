const FEATURES = [
  {
    icon: '🛡️',
    title: 'Proteção total',
    body: 'Estrutura interior em PLA de alta densidade absorve impactos e distribui a força uniformemente. O teu iPhone está protegido.',
    large: false,
  },
  {
    icon: '🧶',
    title: 'Burel autêntico',
    body: 'Exterior em lã prensada da Covilhã — resistente à água, ao desgaste e ao tempo. Um material com 800 anos de história ao serviço do futuro.',
    large: true,
  },
  {
    icon: '⚡',
    title: 'Acesso total',
    body: 'Todos os botões, portas e a câmara totalmente acessíveis. Design pensado ao milímetro.',
    large: false,
  },
  {
    icon: '🎨',
    title: 'Feito à medida',
    body: 'Impressão 3D em PLA significa tolerâncias exactas para cada modelo de iPhone. Encaixe perfeito, sempre.',
    large: false,
  },
  {
    icon: '🌿',
    title: 'Materiais naturais',
    body: 'PLA biodegradável + Burel de lã natural. Protege o teu iPhone e o planeta ao mesmo tempo.',
    large: false,
  },
]

export default function FeaturesSection() {
  return (
    <section className="features-section">
      <div className="features-inner">
        <div className="features-header">
          <span className="section-eyebrow reveal" style={{ color: 'var(--accent-light)' }}>
            Por dentro e por fora
          </span>
          <h2 className="section-title reveal reveal-delay-1">
            Pensado em cada<br /><em>detalhe.</em>
          </h2>
        </div>

<div className="features-grid">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className={[
                'feature-card',
                'reveal',
                `reveal-delay-${(i % 4) + 1}`,
                f.large ? 'large' : '',
              ].filter(Boolean).join(' ')}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
