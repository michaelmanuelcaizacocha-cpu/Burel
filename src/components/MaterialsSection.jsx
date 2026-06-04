export default function MaterialsSection() {
  return (
    <section className="materials-section" id="materiais">
      <div className="materials-inner">
        <span className="section-eyebrow reveal">Os materiais</span>
        <h2 className="section-title reveal reveal-delay-1">
          Tradição e<br /><em>tecnologia.</em>
        </h2>
        <p className="section-body reveal reveal-delay-2">
          Dois materiais com décadas de diferença. Unidos por um propósito comum:
          proteger o que mais usas com o que há de melhor.
        </p>

        <div className="materials-grid">
          <div className="material-block">
            <div className="material-item reveal reveal-delay-1">
              <div className="material-num">01</div>
              <div>
                <h3>PLA — Ácido Poliláctico</h3>
                <p>
                  Plástico biodegradável produzido a partir de fontes renováveis como o amido de milho.
                  A impressão 3D em PLA permite geometrias complexas e tolerâncias precisas —
                  garantindo que a capa se ajusta perfeitamente ao teu iPad.
                </p>
              </div>
            </div>

            <div className="material-item reveal reveal-delay-2">
              <div className="material-num">02</div>
              <div>
                <h3>Burel da Covilhã</h3>
                <p>
                  Tecido de lã prensada produzido na Serra da Estrela há séculos.
                  Naturalmente resistente à água e ao desgaste, com uma textura
                  única que melhora com o uso. Cada pedaço é ligeiramente diferente —
                  como deve ser.
                </p>
              </div>
            </div>

            <div className="material-item reveal reveal-delay-3">
              <div className="material-num">03</div>
              <div>
                <h3>União artesanal</h3>
                <p>
                  O Burel é costurado e colado à estrutura PLA à mão, por artesãos
                  locais. Cada capa leva em média 45 minutos a produzir. Não é em série —
                  é feita para ti.
                </p>
              </div>
            </div>

          </div>

          <div className="material-visual reveal reveal-delay-2">
            <div className="material-visual-label">
              <h4>Burel × PLA</h4>
              <p>Fabricado em Portugal</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
