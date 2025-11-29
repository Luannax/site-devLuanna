import './Pricing.css'

const Pricing = () => {
  const plans = [
    {
      name: 'Básico',
      price: 'R$ 150',
      period: '/mês',
      description: 'Ideal para pequenos negócios',
      features: [
        '4 posts para feed',
        '2 stories',
        'Design personalizado',
        'Suporte via WhatsApp',
        '2 revisões incluídas'
      ],
      highlighted: false,
      icon: '📱'
    },
    {
      name: 'Profissional',
      price: 'R$ 350',
      period: '/mês',
      description: 'Perfeito para crescer nas redes',
      features: [
        '8 posts para feed',
        '4 stories',
        '1 carrossel informativo',
        'Suporte prioritário',
        'Revisões ilimitadas',
        'Calendário editorial'
      ],
      highlighted: true,
      icon: '🚀'
    },
    {
      name: 'Personalizado',
      price: 'Consultar',
      period: '',
      description: 'Adaptado às suas necessidades',
      features: [
        'Quantidade sob demanda',
        'Posts, stories e reels',
        'Carrosséis e vídeos',
        'Identidade visual',
        'Thumbnails e covers',
        'Gestão de redes sociais',
        'Valor a combinar'
      ],
      highlighted: false,
      icon: '🎯'
    }
  ]

  return (
    <section id="pricing" className="pricing">
      <div className="section-header">
        <span className="section-tag">Investimento</span>
        <h2 className="section-title">Planos</h2>
        <p className="section-description">
          Escolha o plano ideal para suas necessidades
        </p>
      </div>
      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
            {plan.highlighted && <div className="popular-badge">Mais Escolhido</div>}
            <div className="plan-icon">{plan.icon}</div>
            <h3 className="plan-name">{plan.name}</h3>
            <p className="plan-description">{plan.description}</p>
            <div className="plan-price">
              <span className="price">{plan.price}</span>
              <span className="period">{plan.period}</span>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>
                  <span className="check-icon">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-plan">
              {plan.highlighted ? 'Escolher Plano' : 'Saber Mais'}
            </a>
          </div>
        ))}
      </div>
      <div className="pricing-footer">
        <div className="testimonial-card">
          <div className="quote-icon">"</div>
          <p className="feedback-quote">
            A Luanna sempre entrega exatamente o que a gente precisa — posts criativos,
            bem alinhados com nossa identidade visual e dentro do prazo. Ela entende a
            linguagem da marca e facilita muito o nosso dia a dia nas redes sociais.
          </p>
          <p className="feedback-author">— Renata Silva, Gerente de Marketing</p>
        </div>
        <div className="pricing-note">
          <p>💡 <strong>Precisa de algo diferente?</strong> Todos os planos podem ser personalizados para atender suas necessidades específicas.</p>
        </div>
      </div>
    </section>
  )
}

export default Pricing
