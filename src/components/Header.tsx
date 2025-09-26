import React, { useState } from 'react';
import { Menu, X, Clock } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showComingSoonPopup, setShowComingSoonPopup] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleComingSoon = () => {
    setShowComingSoonPopup(true);
    setIsMenuOpen(false);
  };

  const menuItems = [
    { name: 'Início', action: scrollToTop },
    { name: 'Plataforma', action: () => scrollToSection('plataforma') },
    { name: 'Modalidades', action: () => scrollToSection('modalidades') },
    { name: 'Ofertas', action: () => scrollToSection('ofertas') }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button onClick={scrollToTop} className="focus:outline-none">
              <img 
                src="https://i.ibb.co/5XF0QTQv/converter-nova-logo.png" 
                alt="Prosaude Logo" 
                className="h-8 w-auto cursor-pointer"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={item.action}
                className="text-gray-600 hover:text-[#004a7c] px-3 py-2 text-sm font-medium transition-colors"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={handleComingSoon}
              className="text-gray-600 hover:text-[#004a7c] px-3 py-2 text-sm font-medium transition-colors"
            >
              Criar conta
            </button>
            <button
              onClick={handleComingSoon}
              className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-sm"
            >
              Entrar
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#004a7c] transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {menuItems.map((item) => (
                <button
                  key={item.name}
                  onClick={item.action}
                  className="text-gray-700 hover:text-[#004a7c] block px-3 py-2 text-base font-medium transition-colors w-full text-left"
                >
                  {item.name}
                </button>
              ))}
              <div className="space-y-2 mt-4">
                <button
                  onClick={handleComingSoon}
                  className="w-full text-gray-700 hover:text-[#004a7c] px-3 py-2 text-base font-medium transition-colors text-left"
                >
                  Criar conta
                </button>
                <button
                  onClick={handleComingSoon}
                  className="w-full bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors text-center"
                >
                  Entrar
                </button>
              </div>
              <a 
                href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-4 bg-[#ff0000] hover:bg-red-600 text-white px-6 py-2 rounded-full font-medium transition-colors block text-center"
              >
                Falar conosco
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Coming Soon Popup */}
      {showComingSoonPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center relative animate-in fade-in duration-300">
            {/* Close button */}
            <button
              onClick={() => setShowComingSoonPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            {/* Icon */}
            <div className="w-16 h-16 bg-gradient-to-r from-[#007BFF] to-[#00CFFF] rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-white" />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-bold text-[#004a7c] mb-4">
              Em breve!
            </h3>

            {/* Description */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              Estamos trabalhando para trazer essa funcionalidade para você. 
              Por enquanto, entre em contato conosco pelo WhatsApp para ter acesso aos nossos serviços.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowComingSoonPopup(false)}
                className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-colors"
              >
                Fechar
              </button>
              <a
                href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20ter%20acesso%20aos%20servi%C3%A7os!"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowComingSoonPopup(false)}
                className="flex-1 px-6 py-3 bg-[#25D366] hover:bg-green-600 text-white rounded-full font-medium transition-colors text-center"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;