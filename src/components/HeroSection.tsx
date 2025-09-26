import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const searchOptions = [
    // Consultas
    { name: 'Consulta ortopédica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta ortopédica!' },
    { name: 'Consulta com especialistas', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta com especialista!' },
    { name: 'Consulta oftalmológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta oftalmológica!' },
    { name: 'Consulta cardiológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta cardiológica!' },
    { name: 'Consulta dermatológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta dermatológica!' },
    { name: 'Consulta ginecológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta ginecológica!' },
    { name: 'Consulta urológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta urológica!' },
    { name: 'Consulta neurológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta neurológica!' },
    { name: 'Consulta psicológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta psicológica!' },
    { name: 'Consulta odontológica', type: 'consulta', message: 'Olá! Vim pelo site e gostaria de agendar uma consulta odontológica!' },
    
    // Exames
    { name: 'Hemograma completo', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar um hemograma completo!' },
    { name: 'Tomografia', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar uma tomografia!' },
    { name: 'Ressonância magnética', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar uma ressonância magnética!' },
    { name: 'Ultrassom', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar um ultrassom!' },
    { name: 'Raio-X', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar um raio-X!' },
    { name: 'Eletrocardiograma', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar um eletrocardiograma!' },
    { name: 'Endoscopia', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar uma endoscopia!' },
    { name: 'Colonoscopia', type: 'exame', message: 'Olá! Vim pelo site e gostaria de agendar uma colonoscopia!' },
    
    // Check-ups
    { name: 'Check-up Padrão', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Padrão!' },
    { name: 'Check-up Mulher', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Mulher!' },
    { name: 'Check-up Homem', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Homem!' },
    { name: 'Check-up Pediátrico', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Pediátrico!' },
    { name: 'Check-up Odonto', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Odonto!' },
    { name: 'Check-up Geriátrico', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Geriátrico!' },
    { name: 'Check-up Atleta', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Atleta!' },
    { name: 'Check-up Executivo', type: 'checkup', message: 'Olá! Vim pelo site e gostaria de agendar um Check-up Executivo!' }
  ];

  const filteredOptions = searchOptions.filter(option =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setShowDropdown(value.length > 0);
  };

  const handleOptionClick = (option: typeof searchOptions[0]) => {
    const encodedMessage = encodeURIComponent(option.message);
    window.open(`https://wa.me/558630851520?text=${encodedMessage}`, '_blank');
    setSearchTerm(option.name);
    setShowDropdown(false);
  };

  const handleSearchClick = () => {
    if (searchTerm.trim()) {
      const encodedMessage = encodeURIComponent(`Olá! Vim pelo site e gostaria de informações sobre: ${searchTerm}`);
      window.open(`https://wa.me/558630851520?text=${encodedMessage}`, '_blank');
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <section className="bg-white pt-32 md:pt-40 pb-8 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Bar - Compact horizontal layout */}
        <div className="bg-gradient-to-r from-[#007BFF] to-[#00CFFF] rounded-[2rem] p-3 lg:p-4 mb-16 relative overflow-visible max-w-5xl mx-auto" style={{ height: 'auto', minHeight: '45px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-6 items-center h-full">
            {/* Left Content */}
            <div className="text-left pl-4 lg:pl-8 py-1">
              <h1 className="text-3xl lg:text-4xl font-black text-white mb-1 leading-tight">
                As melhores clínicas e os melhores profissionais em um só lugar.
              </h1>
              
              <p className="text-white text-base font-medium mb-2">
                Conectamos você a serviços de saúde com preço justo.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 mb-1 lg:mb-0">
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF0000] hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg text-center"
                >
                  Agendar
                </a>
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20uma%20teleconsulta!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#00CFFF] hover:bg-cyan-400 text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg text-center"
                >
                  Teleconsulta
                </a>
              </div>
            </div>

            {/* Right Content - Doctor Image */}
            <div className="flex justify-center lg:justify-end relative -mt-2 lg:-mt-12 -mb-1 lg:-mb-6">
              <img 
                src="https://i.ibb.co/WWPR2s9P/Imagem-mulher-sess-o-1.png" 
                alt="Médica Prosaude" 
                className="w-56 lg:w-72 h-auto object-contain relative z-10"
                style={{ transform: 'translateY(-10px)' }}
              />
            </div>
          </div>
        </div>

        {/* Search Section */}
        <div className="text-center mb-8">
          <p className="text-gray-700 text-lg mb-6">
            Agende consultas e exames no local da sua preferência.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto px-4 sm:px-0 relative" ref={searchRef}>
            <div className="bg-white rounded-full p-2 shadow-lg flex items-center border border-gray-200 w-full">
              <div className="flex-1 flex items-center">
                <input 
                  type="text" 
                  placeholder="Busque por consultas, exames ou check-ups"
                  value={searchTerm}
                  onChange={handleInputChange}
                  onFocus={() => searchTerm.length > 0 && setShowDropdown(true)}
                  className="flex-1 px-4 sm:px-6 py-2 sm:py-3 text-gray-600 placeholder-gray-400 bg-transparent outline-none text-sm sm:text-base"
                />
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 mr-2 sm:mr-4" />
              </div>
              <div className="flex space-x-1 sm:space-x-2">
                <button 
                  onClick={handleSearchClick}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-[#00CFFF] rounded-full flex items-center justify-center hover:bg-cyan-400 transition-colors"
                >
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.097"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Dropdown with search results */}
            {showDropdown && filteredOptions.length > 0 && (
              <div className="absolute top-full left-4 right-4 sm:left-0 sm:right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 z-50 max-h-80 overflow-y-auto">
                {filteredOptions.slice(0, 8).map((option, index) => (
                  <div
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    className="px-6 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">{option.name}</h4>
                        <p className="text-xs text-gray-500 capitalize mt-1">{option.type}</p>
                      </div>
                      <div className="text-[#00CFFF] text-xs font-medium">
                        Agendar
                      </div>
                    </div>
                  </div>
                ))}
                {filteredOptions.length > 8 && (
                  <div className="px-6 py-3 text-center text-gray-500 text-sm border-t border-gray-100">
                    +{filteredOptions.length - 8} mais opções disponíveis
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;