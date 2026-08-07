import './Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span>● Projetos sob medida para o seu negócio</span>
          </div>
          <h1 className="hero-title">
            Soluções digitais que <span className="gradient-text">transformam</span>
          </h1>
          <h2 className="hero-subtitle">
            Sistemas sob medida para empresas que querem evoluir
          </h2>
          <p className="hero-description">
            Transformamos processos em sistemas eficientes, seguros e fáceis de usar,
            desenvolvidos especialmente para a realidade da sua empresa.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Solicitar orçamento
            </a>
            <a href="#projects" className="btn btn-secondary">
              Ver Projetos
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            <img
              src="/images/lbs-tech-logo.png"
              alt="Logo LBS TECH — Soluções que transformam"
              className="profile-image brand-hero-image"
            />
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Role para baixo</span>
        <div className="scroll-arrow">↓</div>
      </div>
    </section>
  )
}

export default Hero
