import './Projects.css'

type Project = {
  title: string
  category: string
  description: string
  tags: string[]
  link: string
  linkLabel: string
  image?: string
  visual?: 'dashboard' | 'finance' | 'pharma' | 'agro'
}

const Projects = () => {
  const featured: Project = {
    title: 'Sistema Empresa Y',
    category: 'Sistema de gestão empresarial',
    description: 'Plataforma completa para centralizar clientes, pedidos, fornecedores, usuários e relatórios gerenciais em uma única operação.',
    tags: ['Supabase', 'PostgreSQL', 'JavaScript', 'RLS'],
    link: 'https://github.com/Luannax/sistema_empresa',
    linkLabel: 'Ver projeto no GitHub',
    visual: 'dashboard'
  }

  const projects: Project[] = [
    {
      title: 'Gestão de Boletos',
      category: 'Integração bancária',
      description: 'Sistema para autenticar, cadastrar e alterar boletos bancários por meio da API de Cobrança do Sicredi.',
      tags: ['API Sicredi', 'JavaScript', 'jQuery'],
      link: 'https://github.com/Luannax/Gestao-de-Boleto-Api-Sicredi',
      linkLabel: 'Ver repositório',
      visual: 'finance'
    },
    {
      title: 'SISCOTFARMA',
      category: 'Sistema colaborativo',
      description: 'Cotação de medicamentos em tempo real, com múltiplos usuários, menor preço e exportação para Excel.',
      tags: ['WebSocket', 'Node.js', 'Excel'],
      link: 'https://github.com/Luannax/SISCOTFARMA',
      linkLabel: 'Ver repositório',
      visual: 'pharma'
    },
    {
      title: 'Soma Agro',
      category: 'Plataforma para o agro',
      description: 'Experiência digital responsiva para uma empresa de sementes, com catálogo de variedades e foco em conversão.',
      tags: ['React 19', 'TypeScript', 'TanStack'],
      link: 'https://github.com/Luannax/soma-agro',
      linkLabel: 'Ver repositório',
      visual: 'agro'
    },
    {
      title: 'Bruna Design',
      category: 'Site profissional',
      description: 'Site comercial com serviços, galeria e contato direto para transformar visitas em novos atendimentos.',
      tags: ['React', 'Responsivo', 'UX'],
      link: 'https://brunajessen.vercel.app/',
      linkLabel: 'Visitar projeto',
      image: '/images/inicio.png'
    },
    {
      title: 'Reni Bio Produtos',
      category: 'E-commerce',
      description: 'Loja de produtos naturais com catálogo, busca e filtros em uma interface simples e responsiva.',
      tags: ['E-commerce', 'Catálogo', 'Web'],
      link: 'https://renibioprodutos.vercel.app',
      linkLabel: 'Visitar projeto',
      image: '/images/reni-bio.png'
    },
    {
      title: 'Doce Mimo',
      category: 'E-commerce',
      description: 'Loja virtual para doces artesanais com catálogo de produtos, carrinho e jornada de compra otimizada.',
      tags: ['E-commerce', 'Carrinho', 'Responsivo'],
      link: 'https://doce-mimo.vercel.app',
      linkLabel: 'Visitar projeto',
      image: '/images/doce-mimo.png'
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
          <span className="projects-kicker"><i></i> Projetos selecionados</span>
          <h2>Sistemas e experiências que <strong>resolvem problemas reais.</strong></h2>
        </div>
        <p>Uma seleção de sistemas de gestão, integrações e plataformas desenvolvidas para diferentes negócios.</p>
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
        {projects.map((project, index) => (
          <a key={project.title} href={project.link} target="_blank" rel="noopener noreferrer" className="modern-project-card">
            <div className="modern-project-cover">
              <span className="project-index">{String(index + 2).padStart(2, '0')}</span>
              <ProjectVisual project={project} />
            </div>
            <div className="modern-project-info">
              <span className="modern-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-card-bottom">
                <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <b aria-hidden="true">↗</b>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="projects-footer">
        <p>Quer conhecer outros códigos e experimentos?</p>
        <a href="https://github.com/Luannax" target="_blank" rel="noopener noreferrer">Ver perfil completo no GitHub <span>↗</span></a>
      </div>
    </section>
  )
}

export default Projects
