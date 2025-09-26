import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
          <h1 className="text-3xl font-bold text-[#004a7c]">Política de Privacidade</h1>
          <p className="text-gray-600 mt-2">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">1. Informações Gerais</h2>
            <p className="mb-6">
              A Prosaude está comprometida em proteger a privacidade e os dados pessoais de nossos usuários. 
              Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos suas informações 
              quando você utiliza nossos serviços de saúde digital.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">2. Informações que Coletamos</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">2.1 Informações Pessoais</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Nome completo</li>
              <li>CPF</li>
              <li>Data de nascimento</li>
              <li>Endereço completo</li>
              <li>Telefone e e-mail</li>
              <li>Informações médicas relevantes</li>
            </ul>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">2.2 Informações de Uso</h3>
            <ul className="list-disc pl-6 mb-6">
              <li>Dados de navegação no site</li>
              <li>Histórico de consultas e exames</li>
              <li>Preferências de agendamento</li>
              <li>Interações com nosso suporte</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">3. Como Utilizamos suas Informações</h2>
            <ul className="list-disc pl-6 mb-6">
              <li>Facilitar o agendamento de consultas e exames</li>
              <li>Conectar você com profissionais de saúde qualificados</li>
              <li>Processar pagamentos e emitir recibos</li>
              <li>Enviar lembretes de consultas</li>
              <li>Melhorar nossos serviços</li>
              <li>Cumprir obrigações legais</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">4. Compartilhamento de Informações</h2>
            <p className="mb-4">
              Suas informações pessoais são compartilhadas apenas quando necessário para:
            </p>
            <ul className="list-disc pl-6 mb-6">
              <li>Prestação de serviços médicos (com clínicas e profissionais parceiros)</li>
              <li>Processamento de pagamentos (com operadoras de cartão)</li>
              <li>Cumprimento de obrigações legais</li>
              <li>Proteção de direitos e segurança</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">5. Segurança dos Dados</h2>
            <p className="mb-6">
              Implementamos medidas de segurança técnicas e organizacionais para proteger suas informações contra 
              acesso não autorizado, alteração, divulgação ou destruição. Utilizamos criptografia, controles de 
              acesso e monitoramento contínuo de nossos sistemas.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">6. Seus Direitos</h2>
            <p className="mb-4">Você tem o direito de:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>Acessar suas informações pessoais</li>
              <li>Corrigir dados incorretos</li>
              <li>Solicitar a exclusão de seus dados</li>
              <li>Portabilidade dos dados</li>
              <li>Revogar consentimentos</li>
              <li>Ser informado sobre o uso de seus dados</li>
            </ul>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">7. Cookies e Tecnologias Similares</h2>
            <p className="mb-6">
              Utilizamos cookies para melhorar sua experiência em nosso site, personalizar conteúdo e analisar 
              o tráfego. Você pode gerenciar suas preferências de cookies através das configurações do seu navegador.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">8. Retenção de Dados</h2>
            <p className="mb-6">
              Mantemos suas informações pelo tempo necessário para cumprir as finalidades descritas nesta política, 
              respeitando os prazos legais aplicáveis e suas solicitações de exclusão.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">9. Alterações nesta Política</h2>
            <p className="mb-6">
              Esta Política de Privacidade pode ser atualizada periodicamente. Notificaremos sobre mudanças 
              significativas através de nosso site ou por e-mail.
            </p>

            <h2 className="text-2xl font-bold text-[#004a7c] mb-4">10. Contato</h2>
            <p className="mb-4">
              Para questões sobre esta Política de Privacidade ou seus dados pessoais, entre em contato:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p><strong>E-mail:</strong> privacidade@prosaude.com.br</p>
              <p><strong>Telefone:</strong> (86) 3085-1520</p>
              <p><strong>WhatsApp:</strong> (86) 3085-1520</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;