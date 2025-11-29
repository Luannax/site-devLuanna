import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <span className="section-tag">Conheça mais</span>
        <h2 className="section-title">Sobre Mim</h2>
      </div>
      <div className="about-content">
        <div className="about-text">
          <p className="about-paragraph">
            Sou <strong>desenvolvedora de software e designer</strong>, com experiência na
            criação de soluções digitais que aliam funcionalidade, estética e estratégia.
          </p>
          <p className="about-paragraph">
            Atuo principalmente no <strong>desenvolvimento de sistemas</strong> e na criação
            de <strong>postagens para redes sociais</strong>, atendendo a demandas de
            comunicação visual e tecnologia com criatividade e agilidade.
          </p>
          <p className="about-paragraph">
            Trabalho focada em entender as necessidades de cada cliente para entregar
            resultados personalizados e impactantes. Minha atuação vai desde a concepção
            de ideias até a execução final, sempre com atenção aos detalhes, consistência
            visual e foco no objetivo do projeto.
          </p>
          <div className="skills-grid">
            <div className="skill-item">
              <div className="skill-icon">💻</div>
              <h4>Desenvolvimento</h4>
              <p>React, TypeScript, Node.js</p>
            </div>
            <div className="skill-item">
              <div className="skill-icon">🎨</div>
              <h4>Design</h4>
              <p>Figma, Canva, Photoshop</p>
            </div>
            <div className="skill-item">
              <div className="skill-icon">📱</div>
              <h4>Social Media</h4>
              <p>Posts, Stories, Reels</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
