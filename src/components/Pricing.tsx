import './Pricing.css'

const Pricing = () => {
  const whatsappUrl = 'https://wa.me/5565999332213?text=' + encodeURIComponent(
    'Olá, LBS TECH! Gostaria de solicitar um orçamento para um sistema sob medida.'
  )

  return (
    <section id="pricing" className="pricing">
      <div className="quote-panel">
        <div className="quote-content">
          <span className="quote-eyebrow">Orçamento personalizado</span>
          <h2>Seu sistema, do jeito que sua empresa precisa.</h2>
          <p>
            Não trabalhamos com planos prontos. Entendemos o seu processo, definimos as
            funcionalidades e preparamos uma proposta exclusiva para o seu projeto.
          </p>

          <div className="quote-benefits">
            <div><span>01</span><p>Escopo alinhado com a sua necessidade</p></div>
            <div><span>02</span><p>Prazo e investimento transparentes</p></div>
            <div><span>03</span><p>Acompanhamento durante o projeto</p></div>
          </div>

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="quote-button">
            Solicitar orçamento
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="quote-visual" aria-hidden="true">
          <div className="system-window">
            <div className="window-top"><i></i><i></i><i></i></div>
            <div className="window-body">
              <div className="window-sidebar"></div>
              <div className="window-dashboard">
                <span></span>
                <div className="metric-row"><i></i><i></i><i></i></div>
                <div className="chart-bars"><i></i><i></i><i></i><i></i><i></i></div>
              </div>
            </div>
          </div>
          <div className="quote-glow"></div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
