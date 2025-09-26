import React from 'react';
import { Check, ChevronRight } from 'lucide-react';

const CheckupSection = () => {
  const checkupPlans = [
    {
      title: 'Check-up Padrão',
      subtitle: 'Pessoas de qualquer idade',
      description: 'O check-up padrão é indicado para pessoas que desejam monitorar o organismo e prevenir doenças.'
    },
    {
      title: 'Check-up Mulher',
      subtitle: 'Mulheres acima de 40 anos',
      description: 'O check-up feminino é específico da saúde da mulher em diferentes fases da vida.'
    },
    {
      title: 'Check-up Homem',
      subtitle: 'Homens acima de 40 anos',
      description: 'O check-up masculino é voltado para prevenção e diagnóstico precoce de doenças que mais afetam os homens.'
    },
    {
      title: 'Check-up Pediátrico',
      subtitle: 'Crianças até 18 anos',
      description: 'O check-up pediátrico permite acompanhar o desenvolvimento físico, emocional e nutricional da criança.'
    },
    {
      title: 'Check-up Odonto',
      subtitle: 'Pessoas de qualquer idade',
      description: 'O check-up odontológico é essencial para manter saúde bucal e evitar tratamentos mais complexos.'
    },
    {
      title: 'Check-up Geriátrico',
      subtitle: 'Pessoas acima de 60 anos',
      description: 'O check-up geriátrico é voltado para prevenção, diagnóstico precoce de doenças comuns no envelhecimento.'
    },
    {
      title: 'Check-up Atleta',
      subtitle: 'Pessoas focadas no esporte',
      description: 'O check-up do atleta é voltado para quem pratica atividades físicas regulares ou esportes de alto rendimento.'
    },
    {
      title: 'Check-up Executivo',
      subtitle: 'Pessoas com rotina intensa',
      description: 'O check-up executivo é avaliação rápida e completa para quem tem uma rotina intensa de trabalho.'
    }
  ];

  return (
    <section className="bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-12">
          {/* Left side - Title with arrow */}
          <div className="flex items-center mb-6 lg:mb-0">
            <h2 
              className="mr-3"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '24px',
                fontWeight: '700',
                color: '#0F172A'
              }}
            >
              Check-up programado prosaude
            </h2>
            <ChevronRight 
              size={24} 
              style={{ color: '#E30613' }}
            />
          </div>

          {/* Right side - Description */}
          <div className="lg:max-w-[400px]">
            <p 
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontSize: '14px',
                fontWeight: '400',
                color: '#374151',
                lineHeight: '20px'
              }}
            >
              Com o check-up programado, você acompanha sua saúde de forma periódica e descobre fatores de risco antes que eles se tornem problemas.
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {checkupPlans.map((plan, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-5 flex flex-col justify-between"
              style={{
                borderRadius: '16px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                minHeight: '290px',
                border: '1px solid #F3F4F6'
              }}
            >
              {/* Top Content */}
              <div>
                {/* Check Icon and Title */}
                <div className="flex items-center mb-3">
                  <div 
                    className="w-9 h-9 rounded-full flex items-center justify-center mr-3"
                    style={{
                      background: 'linear-gradient(90deg, #007BFF 0%, #00CFFF 100%)'
                    }}
                  >
                    <Check className="w-[18px] h-[18px] text-white" />
                  </div>
                  <h3 
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#0F172A'
                    }}
                  >
                    {plan.title}
                  </h3>
                </div>
                
                {/* Subtitle */}
                <p 
                  className="mb-3"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '13px',
                    fontWeight: '400',
                    color: '#6B7280'
                  }}
                >
                  {plan.subtitle}
                </p>
                
                {/* Description */}
                <p 
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#374151',
                    lineHeight: '20px'
                  }}
                >
                  {plan.description}
                </p>
              </div>
              
              {/* Bottom Content - Price and Button */}
              <div className="mt-4">
                {/* Price */}
                <div className="mb-3">
                  <span 
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#0F172A'
                    }}
                  >
                    R$ 449,00
                  </span>
                  <span 
                    className="ml-1"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '12px',
                      fontWeight: '400',
                      color: '#374151'
                    }}
                  >
                    / 12x 39,90 no cartão
                  </span>
                </div>
                
                {/* Button */}
                <a 
                  href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20check-up!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-white font-semibold transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2"
                  style={{
                    backgroundColor: '#E30613',
                    borderRadius: '999px',
                    height: '36px',
                    padding: '0 22px',
                    fontSize: '14px',
                    fontWeight: '600',
                    lineHeight: '36px',
                    textAlign: 'center',
                    textDecoration: 'none',
                    fontFamily: 'Poppins, sans-serif'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#C00010';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#E30613';
                  }}
                >
                  Comprar
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CheckupSection;