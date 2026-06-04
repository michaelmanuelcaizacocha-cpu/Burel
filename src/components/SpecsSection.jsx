const SPECS = [
  { value: '0.8', unit: 'mm', label: 'Espessura mínima PLA' },
  { value: '45', unit: 'min', label: 'Tempo de produção' },
  { value: '100', unit: '%', label: 'Burel português' },
  { value: '5', unit: 'cores', label: 'Variantes disponíveis' },
]

export default function SpecsSection() {
  return (
    <section className="specs-section" id="specs">
      <div className="specs-inner">
        <span className="section-eyebrow reveal">Especificações</span>
        <h2 className="section-title reveal reveal-delay-1">
          Números que<br /><em>importam.</em>
        </h2>
        <p className="section-body reveal reveal-delay-2" style={{ margin: '0 auto' }}>
          Cada detalhe foi medido, testado e refinado até estar exactamente certo.
        </p>

        <div className="specs-grid">
          {SPECS.map((s, i) => (
            <div key={s.label} className={`spec-item reveal reveal-delay-${i + 1}`}>
              <div className="spec-value">
                {s.value}<span>{s.unit}</span>
              </div>
              <div className="spec-label">{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
