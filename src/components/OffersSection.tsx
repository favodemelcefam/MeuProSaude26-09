import React from 'react';

const OffersSection = () => {
  const offers = [
    {
      title: 'Consulta ortopédica',
      price: 'R$ 100,00',
      logo: 'https://i.ibb.co/M5p4tJty/1.png'
    },
    {
      title: 'Hemograma completo',
      price: 'R$ 12,00',
      logo: 'https://i.ibb.co/mrmQC0Wc/2.png'
    },
    {
      title: 'Consulta com especialistas',
      price: 'R$ 130,00',
      logo: 'https://i.ibb.co/wrSfLW4t/3.png'
    },
    {
      title: 'Consulta Oftalmológica',
      price: 'R$ 96,00',
      logo: 'https://i.ibb.co/DPgbKTL8/4.png'
    },
    {
      title: 'Tomografia a partir de',
      price: 'R$ 50,00',
      logo: 'https://i.ibb.co/205WMgRP/5.png'
    }
  ];

  return (
    <section id="ofertas" className="bg-white py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 
          className="mb-12"
          style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: '32px',
            fontWeight: '700',
            color: '#004a7c'
          }}
        >
          Ofertas especiais
        </h2>
        
        {/* Desktop Layout */}
        <div className="hidden md:block">
          <div className="flex gap-6 justify-start">
            {offers.map((offer, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-6 flex-shrink-0"
                style={{
                  width: '220px',
                  height: '160px',
                  border: '1px solid #E5E7EB',
                  borderRadius: '16px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}
              >
                {/* Logo do parceiro */}
                <div 
                  className="flex-shrink-0"
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}
                >
                  <img 
                    src={offer.logo} 
                    alt={`Logo ${offer.title}`}
                    style={{
                      width: '50px',
                      height: '50px',
                      objectFit: 'contain'
                    }}
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 
                    className="mb-2"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#374151',
                      lineHeight: '1.3'
                    }}
                  >
                    {offer.title}
                  </h3>
                  
                  <div 
                    className="mb-3"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#DC2626'
                    }}
                  >
                    {offer.price}
                  </div>
                  
                  <a 
                    href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: '#DC2626',
                      borderRadius: '4px',
                      padding: '4px 12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      textDecoration: 'none',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#B91C1C';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#DC2626';
                    }}
                  >
                    Comprar
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          <div className="grid grid-cols-1 gap-4">
            {offers.slice(0, 3).map((offer, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-6"
                style={{
                  border: '1px solid #E5E7EB',
                  borderRadius: '16px',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px'
                }}
              >
                {/* Logo do parceiro */}
                <div 
                  className="flex-shrink-0"
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}
                >
                  <img 
                    src={offer.logo} 
                    alt={`Logo ${offer.title}`}
                    style={{
                      width: '50px',
                      height: '50px',
                      objectFit: 'contain'
                    }}
                  />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 
                    className="mb-2"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: '#374151',
                      lineHeight: '1.3'
                    }}
                  >
                    {offer.title}
                  </h3>
                  
                  <div 
                    className="mb-3"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#DC2626'
                    }}
                  >
                    {offer.price}
                  </div>
                  
                  <a 
                    href="https://wa.me/558630851520?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20agendar%20uma%20consulta!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-white font-medium transition-colors cursor-pointer"
                    style={{
                      backgroundColor: '#DC2626',
                      borderRadius: '4px',
                      padding: '4px 12px',
                      fontSize: '12px',
                      fontWeight: '500',
                      textDecoration: 'none',
                      fontFamily: 'Poppins, sans-serif'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#B91C1C';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#DC2626';
                    }}
                  >
                    Comprar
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

export default OffersSection;