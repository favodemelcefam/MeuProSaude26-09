import React from 'react';

const AppSection = () => {
  const features = [
    'Agende suas consultas com apenas alguns cliques',
    'Compare preços e escolha a melhor opção',
    'Acesse seu histórico médico a qualquer momento',
    'Receba lembretes de consultas e medicamentos'
  ];

  const modalities = [
    {
      title: 'prosaude',
      planSuffix: 'free',
      planColor: '#6FAAFF',
      headline: 'Para quem busca economia',
      benefits: ['Tabela especial'],
      showPrice: false
    },
    {
      title: 'prosaude',
      planSuffix: 'basic',
      planColor: '#FF3B30',
      headline: 'Economia e foco no sorriso',
      benefits: [
        'Tabela especial',
        'Programa de prevenção',
        'Descontos em farmácias',
        'Descontos em academias',
        'Telemedicina 24h',
        'Check-up odontológico'
      ],
      showPrice: true
    },
    {
      title: 'prosaude',
      planSuffix: 'fit',
      planColor: '#0B68FF',
      headline: 'Economia, praticidade e bem estar',
      benefits: [
        'Tabela especial',
        'Programa de prevenção',
        'Descontos em farmácias',
        'Descontos em academias',
        'Telemedicina 24h',
        'Check-up padrão'
      ],
      showPrice: true
    },
    {
      title: 'prosaude',
      planSuffix: 'plus',
      planColor: '#22C55E',
      headline: 'Praticidade e cuidados especiais',
      benefits: [
        'Tabela especial',
        'Programa de prevenção',
        'Descontos em farmácias',
        'Descontos em academias',
        'Telemedicina 24h',
        'Check-up odontológico',
        'Check-up padrão'
      ],
      showPrice: true
    },
    {
      title: 'prosaude',
      planSuffix: 'gold',
      planColor: '#F5B942',
      headline: 'Saúde integral e cuidados especiais.',
      benefits: [
        'Tabela especial',
        'Programa de prevenção',
        'Descontos em farmácias',
        'Descontos em academias',
        'Telemedicina 24h',
        'Check-up odontológico',
        'Check-up padrão',
        'Check-up complementar'
      ],
      showPrice: true
    }
  ];

  return (
    <section id="plataforma" className="bg-gray-50 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* App Section */}
        <div className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-3xl p-6 lg:p-8 mb-20 relative overflow-hidden max-w-5xl mx-auto">
          {/* Background decorative elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 right-10 w-24 h-24 bg-white/20 rounded-full"></div>
            <div className="absolute bottom-10 left-10 w-16 h-16 bg-white/20 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="text-left">
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">
                Uma plataforma, cinco modalidades de acesso.
              </h2>
              
              <div className="space-y-3 mb-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-white rounded-full mt-3 mr-4 flex-shrink-0"></div>
                    <p className="text-white text-base font-medium">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Content - Phone Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <img 
                  src="https://i.ibb.co/KjG7LLfG/falta-converter-atualizado.png" 
                  alt="App Prosaude" 
                  className="w-80 lg:w-96 h-auto drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Modalities Section */}
        <div id="modalidades" className="bg-white py-8">
          <h2 className="text-2xl font-bold mt-4 mb-5 text-left" style={{ color: '#004a7c', fontSize: '23px', fontWeight: '700', fontFamily: 'Poppins, sans-serif' }}>
            Escolha sua modalidade
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {modalities.map((modality, index) => (
              <div 
                key={index} 
                className="flex flex-col border rounded-xl p-6 shadow-sm bg-white"
                style={{ 
                  minHeight: '370px',
                  borderColor: '#E6E6E6',
                  borderRadius: '20px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                  fontFamily: 'Poppins, sans-serif'
                }}
              >
                {/* Title with two colors */}
                <h3 className="mb-2" style={{ fontSize: '22px', letterSpacing: '-0.2px' }}>
                  <span style={{ color: '#2E5BFF', fontWeight: '700' }}>{modality.title}</span>
                  <span style={{ color: modality.planColor, fontWeight: '700' }}>{modality.planSuffix}</span>
                </h3>
                
                {/* Headline */}
                <p className="mb-2" style={{ 
                  color: '#12283A', 
                  fontSize: '14px', 
                  fontWeight: '600',
                  lineHeight: '1.4'
                }}>
                  {modality.headline}
                </p>
                
                {/* Benefits List */}
                <div className="mb-4" style={{ marginTop: '8px' }}>
                  {modality.benefits.map((benefit, benefitIndex) => (
                    <div 
                      key={benefitIndex} 
                      style={{ 
                        color: '#374151', 
                        fontSize: '14px', 
                        lineHeight: '20px',
                        marginBottom: '4px'
                      }}
                    >
                      {benefit}
                    </div>
                  ))}
                </div>
                
                {/* Price and Button Container - Anchored to bottom */}
                <div style={{ marginTop: 'auto' }}>
                  {/* Price (only for paid plans) */}
                  {modality.showPrice && (
                    <div className="flex items-baseline mb-3">
                      <span style={{ 
                        color: '#0B0B0B', 
                        fontSize: '19px', 
                        fontWeight: '700' 
                      }}>
                        {modality.planSuffix === 'basic' ? 'R$ 21,00' : 
                         modality.planSuffix === 'fit' ? 'R$ 29,90' :
                         modality.planSuffix === 'plus' ? 'R$ 36,90' :
                         modality.planSuffix === 'gold' ? 'R$ 39,90' : 'R$ 50,00'}
                      </span>
                      <span style={{ 
                        color: '#6B7280', 
                        fontSize: '12px',
                        marginLeft: '8px'
                      }}>
                        mensal
                      </span>
                    </div>
                  )}
                  
                  {/* Price for Free plan */}
                  {!modality.showPrice && (
                    <div className="flex items-baseline mb-3">
                      <span style={{ 
                        color: '#0B0B0B', 
                        fontSize: '19px', 
                        fontWeight: '700' 
                      }}>
                        R$ 0,00
                      </span>
                      <span style={{ 
                        color: '#6B7280', 
                        fontSize: '12px',
                        marginLeft: '8px'
                      }}>
                        mensal
                      </span>
                    </div>
                  )}
                  
                  {/* Button */}
                  <a 
                    href={`https://wa.me/558630851520?text=${encodeURIComponent(
                      modality.planSuffix === 'free' 
                        ? 'Olá! Vim pelo site e gostaria de contratar o Prosaude Free por R$ 0,00/mês.'
                        : modality.planSuffix === 'basic'
                        ? 'Olá! Vim pelo site e gostaria de contratar o Prosaude Basic por R$ 21,00/mês.'
                        : modality.planSuffix === 'fit'
                        ? 'Olá! Vim pelo site e gostaria de contratar o Prosaude Fit por R$ 29,90/mês.'
                        : modality.planSuffix === 'plus'
                        ? 'Olá! Vim pelo site e gostaria de contratar o Prosaude Plus por R$ 36,90/mês.'
                        : 'Olá! Vim pelo site e gostaria de contratar o Prosaude Gold por R$ 39,90/mês.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2"
                    style={{
                      backgroundColor: '#E30613',
                      borderRadius: '999px',
                      height: '38px',
                      padding: '0 23px',
                      fontSize: '13px',
                      fontWeight: '600',
                      lineHeight: '38px',
                      textAlign: 'center',
                      textDecoration: 'none',
                      focusRingColor: '#2E5BFF'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#C00010';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#E30613';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    Aderir
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;