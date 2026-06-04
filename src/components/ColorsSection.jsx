import { useState } from 'react'
import { COLORS } from '../colors'
import CaseViewer from './CaseViewer'

export default function ColorsSection() {
  const [active, setActive] = useState(COLORS[0])

  return (
    <section className="colors-section" id="cores">
      <div className="colors-inner">

        <div className="colors-text">
          <span className="section-eyebrow reveal">Burel Original</span>
          <h2 className="section-title reveal reveal-delay-1">
            Seis cores.<br /><em>Infinita personalidade.</em>
          </h2>
          <p className="section-body reveal reveal-delay-2">
            Cada capa é feita com Burel autêntico da Covilhã — tecido de lã
            prensada com séculos de história. Escolhe o tom que melhor te
            representa. Cada cor é única como a Serra da Estrela que a inspira.
          </p>
          <div className="color-swatches reveal reveal-delay-3" style={{ marginTop: 40 }}>
            {COLORS.map((c) => (
              <button
                key={c.id}
                className={`swatch${active.id === c.id ? ' active' : ''}`}
                style={{ background: c.hex }}
                onClick={() => setActive(c)}
                aria-label={c.label}
              >
                <span className="swatch-tooltip">{c.label}</span>
              </button>
            ))}
          </div>
          <p style={{ marginTop: 20, fontSize: 14, fontWeight: 600, color: 'var(--text-mid)' }}>
            {active.label}
          </p>
        </div>

        <div className="colors-display reveal reveal-delay-2">
          <CaseViewer burelColor={active.hex} label={active.label} maxWidth={380} />
        </div>

      </div>
    </section>
  )
}
