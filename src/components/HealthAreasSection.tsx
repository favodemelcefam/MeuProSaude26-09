import React from 'react';

const HealthAreasSection = () => {
  const healthAreas = [
    {
      title: 'Saúde da Mulher',
      image: 'https://i.ibb.co/pj72zDsC/saude-da-mulher.png',
      description: 'Cuidados especializados para todas as fases da vida da mulher.'
    },
    {
      title: 'Saúde do Homem',
      image: 'https://i.ibb.co/nsbXW0fH/saude-do-homem.png',
      description: 'Atendimento focado na prevenção e cuidados masculinos.'
    },
    {
      title: 'Saúde Mental',
      image: 'https://i.ibb.co/1YV5RbCL/saude-mental.png',
      description: 'Cuidado integral com o bem-estar emocional e psicológico.'
    },
    {
      title: 'Saúde Bucal',
      image: 'https://i.ibb.co/ch5S6VJ5/saude-bucal.png',
      description: 'Tratamentos odontológicos completos para toda a família.'
    }
  ];

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center">
            <h2 className="text-3xl font-bold text-[#004a7c] mr-4">Viva bem, viva prosaude</h2>
            <div className="w-8 h-8 bg-[#ff0000] rounded-full flex items-center justify-center relative">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </div>
          </div>
          <div></div>
        </div>

        {/* Health Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {healthAreas.map((area, index) => (
            <div key={index} className="text-center group">
              {/* Image Container */}
              <div className="mb-6">
                <div className="w-full aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <img 
                    src={area.image} 
                    alt={area.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Title */}
              <h3 className="text-xl font-bold text-[#004a7c] mb-4">
                {area.title}
              </h3>
              
              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {area.description}
              </p>

              {/* Action Button */}
              <a 
                href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#ff0000] hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-sm inline-block mt-2"
              >
                Agendar consulta
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HealthAreasSection;