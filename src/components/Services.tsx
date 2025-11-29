import './Services.css'

const Services = () => {
  const services = [
    {
      icon: '💻',
      title: 'Desenvolvimento de Sites',
      description: 'Sites institucionais, landing pages e portfólios responsivos e modernos.'
    },
    {
      icon: '🎨',
      title: 'Criação de Logos',
      description: 'Identidade visual profissional e marcante para sua marca ou negócio.'
    },
    {
      icon: '📱',
      title: 'Post para Feed',
      description: 'Artes personalizadas para o Instagram, Facebook ou outras redes.'
    },
    {
      icon: '🎞️',
      title: 'Carrossel de Conteúdo',
      description: 'Sequência de imagens deslizáveis, ideal para dicas, promoções e passo a passo.'
    },
    {
      icon: '🎬',
      title: 'Reels com Fotos ou Vídeos',
      description: 'Criação de vídeos atrativos com transições, trilha e legenda.'
    },
    {
      icon: '✨',
      title: 'Stories Animados ou Estáticos',
      description: 'Conteúdos diários, semanais ou promocionais para stories com identidade visual.'
    },
    {
      icon: '💳',
      title: 'Cartões Digitais',
      description: 'Cartão de visita interativo para WhatsApp com links e informações personalizadas.'
    },
    {
      icon: '🍽️',
      title: 'Cardápios Digitais',
      description: 'Menus personalizados para restaurantes, lanchonetes, delivery ou stories.'
    },
    {
      icon: '🎉',
      title: 'Convites Digitais',
      description: 'Convites para aniversários, chá revelação, casamento, etc.'
    },
    {
      icon: '🗳️',
      title: 'Artes para Campanha Política',
      description: 'Postagens para candidatos, frases de impacto, reels e stories eleitorais.'
    }
  ]

  return (
    <section id="services" className="services">
      <div className="section-header">
        <span className="section-tag">O que eu faço</span>
        <h2 className="section-title">Serviços</h2>
        <p className="section-description">
          Soluções criativas e personalizadas para transformar sua presença digital
        </p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services
