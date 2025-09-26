import React, { useState } from 'react';
import { 
  Stethoscope, 
  TestTube, 
  ClipboardCheck, 
  Scissors, 
  Smile,
  Brain,
  Home,
  Dumbbell,
  PawPrint,
  Pill,
  ChevronRight
} from 'lucide-react';

const SelectOptionSection = () => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const modalities = [
    { 
      name: 'Consultas', 
      icon: Stethoscope, 
      description: 'Consultas',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de agendar uma consulta médica!'
    },
    { 
      name: 'Exames', 
      icon: TestTube, 
      description: 'Exames',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de agendar um exame!'
    },
    { 
      name: 'Check-up', 
      icon: ClipboardCheck, 
      description: 'Check-up',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de agendar um check-up!'
    },
    { 
      name: 'Cirurgias', 
      icon: Scissors, 
      description: 'Cirurgias',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de informações sobre cirurgias!'
    },
    { 
      name: 'Odontologia', 
      icon: Smile, 
      description: 'Odontologia',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de agendar uma consulta odontológica!'
    },
    { 
      name: 'Psicologia', 
      icon: Brain, 
      description: 'Psicologia',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de agendar uma consulta psicológica!'
    },
    { 
      name: 'Homecare', 
      icon: Home, 
      description: 'Homecare',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de informações sobre serviços de homecare!'
    },
    { 
      name: 'Academias', 
      icon: Dumbbell, 
      description: 'Academias',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de informações sobre parcerias com academias!'
    },
    { 
      name: 'Pets', 
      icon: PawPrint, 
      description: 'Pets',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de informações sobre serviços veterinários!'
    },
    { 
      name: 'Farmácias', 
      icon: Pill, 
      description: 'Farmácias',
      whatsappMessage: 'Olá! Vim pelo site e gostaria de informações sobre descontos em farmácias!'
    }
  ];

  const handleOptionClick = (index: number, whatsappMessage: string) => {
    setSelectedOption(selectedOption === index ? null : index);
    const encodedMessage = encodeURIComponent(whatsappMessage);
    window.open(`https://wa.me/558630851520?text=${encodedMessage}`, '_blank');
  };
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with text and arrow */}
        <div className="flex items-center mb-8">
          <span 
            className="mr-2"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: '14px',
              fontWeight: '400',
              color: '#6B7280'
            }}
          >
            Selecione uma opção
          </span>
          <ChevronRight 
            size={18} 
            style={{ color: '#E30613' }}
          />
        </div>

        {/* Icons Grid */}
        <div className="grid grid-cols-5 lg:grid-cols-10 gap-5 lg:gap-6 justify-items-center">
          {modalities.map((modality, index) => {
            const IconComponent = modality.icon;
            const isSelected = selectedOption === index;
            
            return (
              <div key={index} className="flex flex-col items-center">
                {/* Circle with Icon */}
                <button
                  onClick={() => handleOptionClick(index, modality.whatsappMessage)}
                  className={`
                    w-16 h-16 rounded-full border transition-all duration-200 
                    flex items-center justify-center cursor-pointer
                    focus:outline-none focus:ring-2 focus:ring-offset-2
                    transform hover:scale-110 hover:shadow-lg
                    ${isSelected 
                      ? 'bg-blue-50 border-blue-500' 
                      : 'bg-white border-gray-300 hover:border-blue-500'
                    }
                  `}
                  style={{
                    borderColor: isSelected ? '#2E5BFF' : '#D1D5DB',
                    backgroundColor: isSelected ? '#E6F0FF' : 'white',
                    focusRingColor: '#2E5BFF'
                  }}
                  title={modality.name}
                >
                  <IconComponent 
                    size={26}
                    style={{
                      color: isSelected ? '#2E5BFF' : '#9CA3AF'
                    }}
                  />
                </button>
                
                {/* Description text below icon */}
                <p 
                  className="mt-2 text-center leading-tight"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontSize: '11px',
                    fontWeight: '300',
                    color: '#6B7280',
                    maxWidth: '80px'
                  }}
                >
                  {modality.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SelectOptionSection;