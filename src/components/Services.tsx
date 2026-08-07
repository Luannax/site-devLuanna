import './Services.css'

const Services = () => {
  const services = [
    {
      number: '01',
      title: 'Sistemas sob medida',
      description: 'Desenvolvimento de soluções exclusivas, pensadas para o processo e os objetivos do seu negócio.',
      tags: ['Personalizado', 'Escalável']
    },
    {
      number: '02',
      title: 'Sistemas de gestão',
      description: 'Centralize clientes, vendas, estoque, financeiro e operações em uma plataforma simples de usar.',
      tags: ['Controle', 'Produtividade']
    },
    {
      number: '03',
      title: 'Painéis e automações',
      description: 'Dashboards e fluxos automáticos que reduzem tarefas manuais e ajudam nas decisões do dia a dia.',
      tags: ['Indicadores', 'Eficiência']
    },
    {
      number: '04',
      title: 'Sites e plataformas web',
      description: 'Sites profissionais, portais e aplicações web responsivas para apresentar ou operar o seu negócio.',
      tags: ['Responsivo', 'Moderno']
    }
  ]

  return (
    <section id="services" className="services">
      <div className="section-header">
        <span className="section-tag">Soluções para empresas</span>
        <h2 className="section-title">Tecnologia feita para o seu negócio</h2>
        <p className="section-description">
          Do planejamento à entrega, cada sistema é desenvolvido de acordo com a sua rotina e necessidade.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article key={service.number} className="service-card">
            <div className="service-card-top">
              <span className="service-number">{service.number}</span>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
            <div className="service-tags">
              {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
