import './Projects.css'

type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  link?: string
  linkLabel: string
  image?: string
  visual?: 'dashboard' | 'finance' | 'pharma' | 'agro'
  status?: 'development'
}

const Projects = () => {
  const featured: Project = {
    title: 'OrganizaFisio',
    category: 'Sistema de gestão para clínicas de fisioterapia',
    description: 'Plataforma completa para gerenciar pacientes, agendamentos, evoluções clínicas e financeiro da sua clínica em um só lugar.',
    tags: ['Agenda', 'Prontuário', 'Financeiro', 'Multiusuário'],
    link: 'https://organizafisioweb.devlb.com.br/',
    linkLabel: 'Acessar o sistema',
    visual: 'dashboard'
  }

  const projects: Project[] = [
    {
      title: 'Sistemas sob encomenda',
      category: 'Desenvolvimento personalizado',
      description: 'Sites, portfólios, e-commerces e sistemas sob medida para o que o seu negócio precisar — do zero até a entrega.',
      tags: ['Sites', 'Portfólios', 'E-commerce'],
      link: '#contact',
      linkLabel: 'Solicitar orçamento',
      visual: 'finance'
    },
    {
      title: 'Comanda Facilitada',
      category: 'Comandas digitais para bares e restaurantes',
      description: 'Sistema de comandas digitais para agilizar o atendimento, os pedidos e o controle de caixa do seu estabelecimento.',
      tags: ['Comandas', 'Pedidos', 'Gestão'],
      linkLabel: 'Em desenvolvimento',
      visual: 'pharma',
      status: 'development'
    },
    {
      title: 'Plataforma B2B',
      category: 'Negócios entre empresas',
      description: 'Ambiente digital para conectar empresas, facilitar negociações e centralizar pedidos entre parceiros comerciais.',
      tags: ['B2B', 'Pedidos', 'Parcerias'],
      linkLabel: 'Em desenvolvimento',
      visual: 'agro',
      status: 'development'
    }
  ]

  const ProjectVisual = ({ project }: { project: Project }) => {
    if (project.image) {
      return <img src={project.image} alt={`Tela do projeto ${project.title}`} className="project-cover-image" />
    }

    return (
      <div className={`project-generated-visual visual-${project.visual}`} aria-hidden="true">
        <div className="visual-top"><i></i><i></i><i></i></div>
        <div className="visual-content">
          <span className="visual-label">{project.category}</span>
          <strong>{project.title}</strong>
          <div className="visual-lines"><i></i><i></i><i></i></div>
        </div>
      </div>
    )
  }

  return (
    <section id="projects" className="projects">
      <div className="projects-heading">
        <div>
          <span className="projects-kicker"><i></i> Nossas soluções</span>
          <h2>Sistemas e experiências que <strong>resolvem problemas reais.</strong></h2>
        </div>
        <p>Soluções prontas e sob medida da LBS TECH para diferentes negócios e segmentos.</p>
      </div>

      <a href={featured.link} target="_blank" rel="noopener noreferrer" className="featured-project">
        <div className="featured-copy">
          <span className="featured-label">Case em destaque · 01</span>
          <p className="featured-category">{featured.category}</p>
          <h3>{featured.title}</h3>
          <p className="featured-description">{featured.description}</p>
          <div className="project-tags">{featured.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <span className="project-link">{featured.linkLabel} <b>↗</b></span>
        </div>
        <div className="featured-dashboard" aria-hidden="true">
          <div className="dashboard-frame">
            <div className="dashboard-top"><i></i><i></i><i></i><span>Visão geral</span></div>
            <div className="dashboard-layout">
              <div className="dashboard-side"><i></i><i></i><i></i><i></i></div>
              <div className="dashboard-main">
                <div className="dashboard-title"></div>
                <div className="dashboard-metrics"><i></i><i></i><i></i></div>
                <div className="dashboard-chart"><span></span><i></i><i></i><i></i><i></i><i></i></div>
              </div>
            </div>
          </div>
        </div>
      </a>

      <div className="project-modern-grid">
        {projects.map((project, index) => {
          const cardContent = (
            <>
              <div className="modern-project-cover">
                <span className="project-index">{String(index + 2).padStart(2, '0')}</span>
                {project.status === 'development' && <span className="development-badge">Em desenvolvimento</span>}
                <ProjectVisual project={project} />
              </div>
              <div className="modern-project-info">
                <span className="modern-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card-bottom">
                  <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  {project.status !== 'development' && <b aria-hidden="true">↗</b>}
                </div>
              </div>
            </>
          )

          if (project.status === 'development') {
            return (
              <div key={project.title} className="modern-project-card is-development">
                {cardContent}
              </div>
            )
          }

          const isExternal = project.link?.startsWith('http')

          return (
            <a
              key={project.title}
              href={project.link}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              className="modern-project-card"
            >
              {cardContent}
            </a>
          )
        })}
      </div>

      <div className="projects-footer">
        <p>Quer uma solução sob medida para o seu negócio?</p>
        <a href="#contact">Fale com a LBS TECH <span>↗</span></a>
      </div>
    </section>
  )
}

export default Projects
