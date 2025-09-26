import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-[#004a7c] hover:text-blue-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar ao início
          </Link>
          <h1 className="text-3xl font-bold text-[#004a7c]">Termos de Uso</h1>
          <p className="text-gray-600 mt-2">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">1. Aceitação dos Termos</h2>
            <p className="mb-6">
              Ao acessar e utilizar os serviços da Prosaude, você concorda em cumprir e estar vinculado a estes 
              Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve utilizar nossos serviços.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">2. Descrição dos Serviços</h2>
            <p className="mb-4">A Prosaude oferece:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Plataforma digital para agendamento de consultas médicas</li>
              <li>Agendamento de exames laboratoriais e de imagem</li>
              <li>Check-ups programados</li>
              <li>Conexão com rede de clínicas e profissionais parceiros</li>
              <li>Serviços de telemedicina</li>
              <li>Programas de prevenção e bem-estar</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">3. Cadastro e Conta do Usuário</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">3.1 Requisitos</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Ser maior de 18 anos ou ter autorização dos responsáveis</li>
              <li>Fornecer informações verdadeiras e atualizadas</li>
              <li>Manter a confidencialidade de suas credenciais</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">3.2 Responsabilidades</h3>
            <ul className="list-disc pl-6 mb-6">
              <li>Manter seus dados atualizados</li>
              <li>Não compartilhar sua conta com terceiros</li>
              <li>Notificar imediatamente sobre uso não autorizado</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">4. Uso dos Serviços</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">4.1 Uso Permitido</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Agendar consultas e exames para uso pessoal</li>
              <li>Acessar informações sobre sua saúde</li>
              <li>Utilizar recursos de telemedicina</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">4.2 Uso Proibido</h3>
            <ul className="list-disc pl-6 mb-6">
              <li>Fornecer informações falsas</li>
              <li>Usar os serviços para fins ilegais</li>
              <li>Interferir no funcionamento da plataforma</li>
              <li>Violar direitos de propriedade intelectual</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">5. Pagamentos e Cancelamentos</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">5.1 Pagamentos</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Preços podem variar conforme o serviço e localização</li>
              <li>Pagamento deve ser realizado antes da prestação do serviço</li>
              <li>Aceitamos cartões de crédito, débito e PIX</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">5.2 Cancelamentos</h3>
            <ul className="list-disc pl-6 mb-6">
              <li>Cancelamentos devem ser feitos com até 24h de antecedência</li>
              <li>Cancelamentos tardios podem estar sujeitos a taxas</li>
              <li>Reembolsos seguem nossa política específica</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">6. Responsabilidades e Limitações</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">6.1 Responsabilidade da Prosaude</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Facilitar a conexão entre usuários e profissionais</li>
              <li>Manter a plataforma funcionando adequadamente</li>
              <li>Proteger dados pessoais conforme nossa Política de Privacidade</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">6.2 Limitações</h3>
            <ul className="list-disc pl-6 mb-6">
              <li>Não somos responsáveis pela qualidade dos serviços médicos prestados por terceiros</li>
              <li>Não garantimos disponibilidade 100% da plataforma</li>
              <li>Não somos responsáveis por decisões médicas tomadas por profissionais</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">7. Propriedade Intelectual</h2>
            <p className="mb-6">
              Todo o conteúdo da plataforma Prosaude, incluindo textos, imagens, logos, software e design, 
              é protegido por direitos autorais e outras leis de propriedade intelectual. É proibida a 
              reprodução sem autorização expressa.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">8. Privacidade e Proteção de Dados</h2>
            <p className="mb-6">
              O tratamento de seus dados pessoais é regido por nossa Política de Privacidade, que faz parte 
              integrante destes Termos de Uso. Recomendamos a leitura atenta de ambos os documentos.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">9. Suspensão e Encerramento</h2>
            <p className="mb-4">Podemos suspender ou encerrar sua conta em caso de:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Violação destes Termos de Uso</li>
              <li>Uso fraudulento dos serviços</li>
              <li>Comportamento inadequado</li>
              <li>Solicitação do próprio usuário</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">10. Alterações nos Termos</h2>
            <p className="mb-6">
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações 
              entrarão em vigor imediatamente após a publicação. O uso continuado dos serviços constitui 
              aceitação das modificações.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">11. Lei Aplicável e Foro</h2>
            <p className="mb-6">
              Estes Termos de Uso são regidos pelas leis brasileiras. Qualquer disputa será resolvida no 
              foro da comarca de Teresina, Piauí, com renúncia expressa a qualquer outro foro.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">12. Contato</h2>
            <p className="mb-4">
              Para dúvidas sobre estes Termos de Uso, entre em contato:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p><strong>E-mail:</strong> contato@prosaude.com.br</p>
              <p><strong>Telefone:</strong> (86) 3085-1520</p>
              <p><strong>WhatsApp:</strong> (86) 3085-1520</p>
              <p><strong>Endereço:</strong> Teresina, Piauí, Brasil</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Terms;