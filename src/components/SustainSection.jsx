export default function SustainSection() {
  return (
    <section className="sustain-section" id="sustentabilidade">
      <div className="sustain-inner">

        <div>
          <span className="section-eyebrow reveal">Sustentabilidade</span>
          <h2 className="section-title reveal reveal-delay-1">
            Bom para o iPad.<br /><em>Bom para o planeta.</em>
          </h2>
          <p className="section-body reveal reveal-delay-2">
            Cada escolha de material foi feita a pensar no impacto ambiental.
            Não é um extra — é parte do que somos.
          </p>
          <div className="sustain-img-wrap reveal reveal-delay-3">
            <img
              src="/images/Designer(2).png"
              alt="Componentes da capa Softie Burel"
              className="sustain-img"
            />
          </div>
        </div>

        <div className="sustain-badges">
          {[
            { icon: '🌱', title: 'PLA biodegradável', desc: 'O plástico da estrutura é feito de fontes vegetais renováveis e degrada-se naturalmente no fim de vida.' },
            { icon: '🐑', title: 'Lã natural portuguesa', desc: 'O Burel é um tecido de lã virgem produzido localmente, sem microplásticos nem químicos agressivos.' },
            { icon: '📦', title: 'Embalagem sem plástico', desc: 'Embalagem 100% em papel reciclado. Sem esferovite, sem sacos plásticos — só o necessário.' },
            { icon: '🏭', title: 'Produção local', desc: 'Fabricado em Portugal, reduzindo o transporte e apoiando artesãos e comunidades locais.' },
          ].map((b, i) => (
            <div key={b.title} className={`sustain-badge reveal reveal-delay-${i + 1}`}>
              <div className="sustain-badge-icon">{b.icon}</div>
              <div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
