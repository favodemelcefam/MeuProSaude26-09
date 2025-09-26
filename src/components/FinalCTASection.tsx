import React from 'react';

const FinalCTASection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    {
      title: 'Navegação',
      links: [
        { name: 'Início', action: scrollToTop },
        { name: 'Plataforma', action: () => scrollToSection('plataforma') },
        { name: 'Modalidades', action: () => scrollToSection('modalidades') },
        { name: 'Ofertas', action: () => scrollToSection('ofertas') }
      ]
    },
    {
      title: 'Áreas da Saúde',
      links: [
        { 
          name: 'Saúde da Mulher', 
          href: 'https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20de%20Sa%C3%BAde%20da%20Mulher!' 
        },
        { 
          name: 'Saúde do Homem', 
          href: 'https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20de%20Sa%C3%BAde%20do%20Homem!' 
        },
        { 
          name: 'Saúde Mental', 
          href: 'https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20de%20Sa%C3%BAde%20Mental!' 
        },
        { 
          name: 'Saúde Bucal', 
          href: 'https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta%20de%20Sa%C3%BAde%20Bucal!' 
        }
      ]
    },
    {
      title: 'Informações',
      links: [
        { name: 'Contato', href: 'https://wa.me/558630851520' },
        { name: 'Termos de uso', href: '/termos-de-uso' },
        { name: 'Política de privacidade', href: '/politica-de-privacidade' }
      ]
    }
  ];

  return (
    <section className="bg-white py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Final CTA */}
        <div className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-3xl p-8 lg:p-12 text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
            Acesso fácil, preço reduzido.
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Para oferecer mais qualidade, confiança e praticidade, contamos com uma rede de clínicas parceiras cuidadosamente selecionadas.
          </p>
          <a 
            href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20come%C3%A7ar%20agora!"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ff0000] hover:bg-red-600 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl inline-block"
          >
            Começar Agora
          </a>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-[#004a7c] mb-4 text-lg">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.action ? (
                      <button
                        onClick={link.action}
                        className="text-gray-600 hover:text-[#004a7c] transition-colors text-sm text-left"
                      >
                        {link.name}
                      </button>
                    ) : (
                      <a 
                        href={typeof link === 'string' ? '#' : link.href} 
                        className="text-gray-600 hover:text-[#004a7c] transition-colors text-sm"
                        target={typeof link === 'object' && link.href && link.href.startsWith('http') ? '_blank' : undefined}
                        rel={typeof link === 'object' && link.href && link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {typeof link === 'string' ? link : link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Media Section */}
        <div className="text-center mb-8">
          <h3 className="font-bold text-[#004a7c] mb-6 text-lg">Siga-nos nas redes sociais</h3>
          <div className="flex justify-center space-x-6">
            {/* Instagram */}
            <a 
              href="https://www.instagram.com/meuprosaude?igsh=eG5lNzZjb2hoZnFl&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            {/* Facebook */}
            <a 
              href="https://www.facebook.com/profile.php?id=61578305315452#"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a 
              href="https://www.youtube.com/@meuprosaude"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;