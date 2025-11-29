import './Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span>✨ Disponível para Freelance</span>
          </div>
          <h1 className="hero-title">
            Olá, eu sou <span className="gradient-text">Luanna</span>
          </h1>
          <h2 className="hero-subtitle">
            Dev de Software & Designer
          </h2>
          <p className="hero-description">
            Procurando alguém que faça mágica com suas redes sociais e desenvolva
            soluções digitais incríveis? Transformo ideias em realidade com
            criatividade, código e design!
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              Fale Comigo
            </a>
            <a href="#projects" className="btn btn-secondary">
              Ver Projetos
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-container">
            <img 
              src="/images/profile.jpg" 
              alt="Luanna Bahia - Dev & Designer" 
              className="profile-image"
            />
            <div className="floating-card card-1">💻</div>
            <div className="floating-card card-2">🎨</div>
            <div className="floating-card card-3">✨</div>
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
