import './Projects.css'
import { useState } from 'react'

const Projects = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxContent, setLightboxContent] = useState<{type: 'image' | 'video', src: string} | null>(null)
  const [carouselIndex, setCarouselIndex] = useState(0)
  const [activeProject, setActiveProject] = useState<typeof projects[0] | null>(null)

  const projects = [
    {
      title: 'Site Bruna Design de Sobrancelhas',
      category: 'Desenvolvimento Web',
      description: 'Site institucional para profissional de design de sobrancelhas. Layout elegante, informações de serviços, galeria de fotos e formulário de contato.',
      image: '/images/inicio.png',
      link: 'https://brunajessen.vercel.app/',
      type: 'website' as const
    },
    {
      title: 'E-commerce Doce Mimo',
      category: 'Desenvolvimento Web',
      description: 'Loja virtual completa para venda de doces artesanais. Sistema de carrinho, checkout e catálogo de produtos.',
      image: '/images/doce-mimo.png',
      link: 'https://doce-mimo.vercel.app',
      type: 'website' as const
    },
    {
      title: 'E-commerce Reni Bio Produtos',
      category: 'Desenvolvimento Web',
      description: 'E-commerce de produtos naturais e orgânicos. Interface moderna e responsiva com sistema de busca e filtros.',
      image: '/images/reni-bio.png',
      link: 'https://renibioprodutos.vercel.app',
      type: 'website' as const
    },
    {
      title: 'Reformulação Logo Orient',
      category: 'Design & Branding',
      description: 'Reformulação completa da identidade visual da Orient Ótica e Relojoaria. Logo moderna com elementos que remetem a relógios e óculos.',
      image: '/images/orient-logo.jpg',
      type: 'image' as const
    },
    {
      title: 'Post Orient - Exame de Vista',
      category: 'Social Media',
      description: 'Post promocional para divulgação de exame de vista computadorizado. Design impactante com cores vibrantes e informações de contato.',
      image: '/images/oriente-post.jpg',
      type: 'image' as const
    },
    {
      title: 'Posts para Sistema de Gestão',
      category: 'Social Media',
      description: 'Série de 4 posts promocionais criados para a ABmaxsoft. Campanha focada em demonstrar benefícios e segmentos atendidos pelo sistema.',
      images: [
        '/images/post1-abmaxsoft.png',
        '/images/post2-abmaxsoft.png',
        '/images/post3-abmaxsoft.png',
        '/images/post4-abmaxsoft.png'
      ],
      type: 'carousel' as const
    },
    {
      title: 'Stories Abamaxsoft',
      category: 'Vídeo',
      description: 'Stories animados para atrair empresas interessadas em soluções de gestão. Tipografia em destaque, cores contrastantes e animações.',
      image: '/images/story-project.png',
      type: 'video' as const,
      videoUrl: '/images/story_rede_social.mp4'
    },
    {
      title: 'Reels Institucionais',
      category: 'Vídeo',
      description: 'Série de 3 vídeos curtos e dinâmicos para destacar os benefícios do sistema de gestão. Ideal para engajamento rápido nas redes sociais.',
      image: '/images/reels-project.jpg',
      videos: [
        '/images/1.mp4',
        '/images/2.mp4',
        '/images/3.mp4'
      ],
      type: 'videoCarousel' as const
    },
    {
      title: 'Carrossel Informativo',
      category: 'Social Media',
      description: 'Sequência de cards informativos apresentando funcionalidades e vantagens. Visual limpo, com linguagem direta.',
      images: [
        '/images/carrossel1.png',
        '/images/carrossel2.png',
        '/images/carrossel3.png',
      ],
      type: 'carousel' as const
    }
  ]

  const openLightbox = (project: typeof projects[0]) => {
    if (project.type === 'website' && project.link) {
      window.open(project.link, '_blank')
    } else if (project.type === 'carousel' && project.images) {
      setActiveProject(project)
      setLightboxContent({ type: 'image', src: project.images[0] })
      setCarouselIndex(0)
      setLightboxOpen(true)
    } else if (project.type === 'videoCarousel' && project.videos) {
      setActiveProject(project)
      setLightboxContent({ type: 'video', src: project.videos[0] })
      setCarouselIndex(0)
      setLightboxOpen(true)
    } else if (project.type === 'image' && project.image) {
      setActiveProject(project)
      setLightboxContent({ type: 'image', src: project.image })
      setLightboxOpen(true)
    } else if (project.type === 'video' && project.videoUrl) {
      setActiveProject(project)
      setLightboxContent({ type: 'video', src: project.videoUrl })
      setLightboxOpen(true)
    }
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setLightboxContent(null)
    setCarouselIndex(0)
    setActiveProject(null)
  }

  const nextCarouselImage = () => {
    if (!activeProject) return
    
    if (activeProject.type === 'carousel' && activeProject.images) {
      const nextIndex = (carouselIndex + 1) % activeProject.images.length
      setCarouselIndex(nextIndex)
      setLightboxContent({ type: 'image', src: activeProject.images[nextIndex] })
    } else if (activeProject.type === 'videoCarousel' && activeProject.videos) {
      const nextIndex = (carouselIndex + 1) % activeProject.videos.length
      setCarouselIndex(nextIndex)
      setLightboxContent({ type: 'video', src: activeProject.videos[nextIndex] })
    }
  }

  const prevCarouselImage = () => {
    if (!activeProject) return
    
    if (activeProject.type === 'carousel' && activeProject.images) {
      const prevIndex = carouselIndex === 0 ? activeProject.images.length - 1 : carouselIndex - 1
      setCarouselIndex(prevIndex)
      setLightboxContent({ type: 'image', src: activeProject.images[prevIndex] })
    } else if (activeProject.type === 'videoCarousel' && activeProject.videos) {
      const prevIndex = carouselIndex === 0 ? activeProject.videos.length - 1 : carouselIndex - 1
      setCarouselIndex(prevIndex)
      setLightboxContent({ type: 'video', src: activeProject.videos[prevIndex] })
    }
  }

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <span className="section-tag">Portfólio</span>
        <h2 className="section-title">Projetos</h2>
        <p className="section-description">
          Alguns trabalhos que já desenvolvi para clientes satisfeitos
        </p>
      </div>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div 
            key={index} 
            className="project-card"
            onClick={() => openLightbox(project)}
            style={{ cursor: 'pointer' }}
          >
            <div className="project-image">
              <img 
                src={
                  project.type === 'carousel' ? project.images![0] : 
                  project.type === 'videoCarousel' ? project.image! : 
                  project.image!
                } 
                alt={project.title}
                className="project-img"
              />
              <div className="project-overlay">
                <span className="project-category">{project.category}</span>
                {project.type === 'website' && (
                  <span className="project-action">🔗 Visitar Site</span>
                )}
                {project.type === 'image' && (
                  <span className="project-action">🔍 Ampliar</span>
                )}
                {project.type === 'carousel' && (
                  <span className="project-action">📱 Ver Posts ({project.images!.length})</span>
                )}
                {project.type === 'videoCarousel' && (
                  <span className="project-action">🎬 Ver Vídeos ({project.videos!.length})</span>
                )}
                {project.type === 'video' && (
                  <span className="project-action">▶️ Visualizar</span>
                )}
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="projects-cta">
        <p>Quer ver mais trabalhos?</p>
        <a href="#contact" className="btn btn-primary">Entre em Contato</a>
      </div>

      {lightboxOpen && lightboxContent && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>✕</button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            {lightboxContent.type === 'image' && (
              <>
                <img src={lightboxContent.src} alt="Projeto ampliado" />
                {activeProject?.type === 'carousel' && activeProject.images && (
                  <div className="carousel-controls">
                    <button className="carousel-btn prev" onClick={prevCarouselImage}>‹</button>
                    <span className="carousel-counter">{carouselIndex + 1} / {activeProject.images.length}</span>
                    <button className="carousel-btn next" onClick={nextCarouselImage}>›</button>
                  </div>
                )}
              </>
            )}
            {lightboxContent.type === 'video' && (
              <>
                <video 
                  src={lightboxContent.src} 
                  controls 
                  autoPlay 
                  loop
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '80vh', 
                    width: 'auto',
                    height: 'auto',
                    borderRadius: '12px' 
                  }}
                >
                  Seu navegador não suporta vídeo HTML5.
                </video>
                {activeProject?.type === 'videoCarousel' && activeProject.videos && (
                  <div className="carousel-controls">
                    <button className="carousel-btn prev" onClick={prevCarouselImage}>‹</button>
                    <span className="carousel-counter">{carouselIndex + 1} / {activeProject.videos.length}</span>
                    <button className="carousel-btn next" onClick={nextCarouselImage}>›</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
