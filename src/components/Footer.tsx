import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white py-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Logo */}
          <div className="mb-4 md:mb-0">
            <img 
              src="https://i.ibb.co/5XF0QTQv/converter-nova-logo.png" 
              alt="Prosaude Logo" 
              className="h-8 w-auto"
            />
          </div>

          {/* Copyright and Links */}
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <span className="text-gray-500 text-sm">© Todos os direitos reservados</span>
            <div className="flex space-x-4 text-sm">
              <a href="/termos-de-uso" className="text-gray-500 hover:text-[#004a7c] transition-colors">Termos de Uso</a>
              <a href="/politica-de-privacidade" className="text-gray-500 hover:text-[#004a7c] transition-colors">Política de Privacidade</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;