import React from 'react';

const ConsultationsSection = () => {
  const features = [
    'Acesso fácil, preços reduzidos, atendimento humanizado',
    'Sem carência e sem burocracia',
    'Para você ou para empresas'
  ];

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Shape with Gradient */}
        <div className="bg-gradient-to-r from-[#007BFF] to-[#00CFFF] rounded-3xl p-6 lg:p-8 mb-12 relative overflow-visible max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center h-full">
            {/* Left Content */}
            <div className="text-left">
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
                Consultas, exames e cirurgias com preço justo
              </h2>
              
              <p className="text-white text-base font-medium mb-1">
                Saúde de qualidade não precisa custar caro. Aqui você encontra consultas, exames e cirurgias com os melhores preços, sem abrir mão da excelência.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-1">
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#FF0000] hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg text-center"
                >
                  Agendar
                </a>
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20exames!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#00CFFF] hover:bg-cyan-400 text-white px-5 py-2 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg text-center"
                >
                  Exames
                </a>
              </div>
            </div>

            {/* Right Content - Doctor Image */}
            <div className="flex justify-center lg:justify-end relative mt-4 lg:-mt-12 -mb-2 lg:-mb-4">
              <img 
                src="https://i.ibb.co/GfvjLPQg/imagem-atualizada.png" 
                alt="Médica Prosaude" 
                className="w-56 lg:w-80 h-auto object-contain relative z-10"
                style={{ transform: 'translateY(-20px)' }}
              />
            </div>
          </div>
        </div>

        {/* Feature Cards Below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center">
              <h3 className="text-[#007BFF] font-bold text-lg mb-2">
                {feature}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConsultationsSection;