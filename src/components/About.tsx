import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-shell">
        <div className="about-intro">
          <span className="about-kicker"><i></i> Sobre a LBS TECH</span>
          <h2>
            Tecnologia que se adapta ao seu negócio,
            <strong> não o contrário.</strong>
          </h2>
          <p>
            Criamos sistemas personalizados para organizar processos, reduzir tarefas
            manuais e dar mais controle à sua empresa.
          </p>
          <a href="#services" className="about-link">
            Conhecer nossas soluções <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="about-visual" aria-label="Características da LBS TECH">
          <div className="about-orbit orbit-one"></div>
          <div className="about-orbit orbit-two"></div>
          <div className="about-monogram">
            <span>LBS</span>
            <small>TECH</small>
          </div>
          <div className="about-float-card float-card-one">
            <span>01</span>
            <p>Projeto sob medida</p>
          </div>
          <div className="about-float-card float-card-two">
            <span>02</span>
            <p>Processo simplificado</p>
          </div>
          <div className="about-float-card float-card-three">
            <span>03</span>
            <p>Foco em resultado</p>
          </div>
        </div>
      </div>

      <div className="about-principles">
        <article>
          <span>01</span>
          <div>
            <h3>Entender antes de desenvolver</h3>
            <p>Mapeamos sua rotina e os desafios reais antes de definir a solução.</p>
          </div>
        </article>
        <article>
          <span>02</span>
          <div>
            <h3>Simples para quem vai usar</h3>
            <p>Tecnologia eficiente, com uma experiência clara para sua equipe.</p>
          </div>
        </article>
        <article>
          <span>03</span>
          <div>
            <h3>Preparado para evoluir</h3>
            <p>Estrutura pensada para acompanhar o crescimento da sua operação.</p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default About
