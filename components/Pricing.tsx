import React, { useState } from 'react';
import { PlanType, PricingPlan } from '../types';
import PricingCard from './PricingCard';

const Pricing: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PlanType>('B2C');

  const b2cPlans: PricingPlan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 'R$ 0',
      description: 'Ideal para experimentar o provador virtual.',
      cta: 'Começar Grátis',
      features: [
        { text: '1 Perfil Corporal', included: true },
        { text: 'Medição por foto (Limitada)', included: true },
        { text: 'Recomendação simples de tamanho', included: true },
        { text: 'Avatar 3D básico', included: true },
        { text: 'Uso em lojas parceiras', included: true },
        { text: 'Exportar medidas', included: false },
        { text: 'Múltiplos perfis', included: false },
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 'R$ 19,90',
      period: 'mês',
      description: 'Para quem compra online com frequência.',
      cta: 'Assinar Premium',
      highlight: true,
      features: [
        { text: 'Scan corporal avançado (Foto + Vídeo)', included: true },
        { text: 'Avatar 3D realista', included: true },
        { text: 'Simulação de tecidos', included: true },
        { text: 'Recomendação por marca', included: true },
        { text: 'Histórico completo', included: true },
        { text: 'Salvar looks e comparações', included: true },
        { text: 'Compras sob medida', included: true },
      ]
    },
    {
      id: 'family',
      name: 'Family',
      price: 'R$ 39,90',
      period: 'mês',
      description: 'A solução perfeita para toda a família.',
      cta: 'Assinar Família',
      features: [
        { text: 'Até 5 perfis corporais', included: true },
        { text: 'Compartilhamento de medidas', included: true },
        { text: 'Todas as vantagens Premium', included: true },
        { text: 'Gestão centralizada', included: true },
        { text: 'Scan corporal avançado', included: true },
        { text: 'Avatar 3D realista', included: true },
        { text: 'Simulação de tecidos', included: true },
      ]
    }
  ];

  const b2bPlans: PricingPlan[] = [
    {
      id: 'starter',
      name: 'Starter',
      price: 'R$ 149',
      period: 'mês',
      description: 'Para pequenas lojas e startups de moda.',
      cta: 'Testar Starter',
      features: [
        { text: 'Plugin de provador virtual', included: true },
        { text: 'Recomendação de tamanho', included: true },
        { text: 'Até 50 produtos cadastrados', included: true },
        { text: 'Relatórios básicos', included: true },
        { text: 'Integração Shopify/Nuvemshop', included: true },
        { text: 'API de integração completa', included: false },
        { text: 'Customização de grade', included: false },
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 'R$ 499',
      period: 'mês',
      description: 'Para lojas médias e marcas próprias.',
      cta: 'Começar Pro',
      highlight: true,
      features: [
        { text: 'Provador 3D completo', included: true },
        { text: 'Scan corporal por IA', included: true },
        { text: 'Avatar 3D no seu site', included: true },
        { text: 'API de integração', included: true },
        { text: 'Relatórios avançados', included: true },
        { text: 'Customização de grade', included: true },
        { text: 'Recomendações por marca', included: true },
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Sob Consulta',
      description: 'Para grandes marcas e marketplaces.',
      cta: 'Falar com Vendas',
      features: [
        { text: 'IA treinada com seus dados', included: true },
        { text: 'Modelagem exclusiva', included: true },
        { text: 'SLA Dedicado', included: true },
        { text: 'Solução White-label', included: true },
        { text: 'Integração ERP/CRM', included: true },
        { text: 'Suporte prioritário 24/7', included: true },
        { text: 'Consultoria de conversão', included: true },
      ]
    }
  ];

  const plans = activeTab === 'B2C' ? b2cPlans : b2bPlans;

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Nossos Planos</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            A solução certa para o seu <span className="text-indigo-600">tamanho</span>.
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            Escolha entre soluções para você comprar com confiança ou para sua loja vender mais e trocar menos.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-xl shadow-md inline-flex border border-slate-200">
            <button
              onClick={() => setActiveTab('B2C')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'B2C'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Para Você (B2C)
            </button>
            <button
              onClick={() => setActiveTab('B2B')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeTab === 'B2B'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Para Lojas (B2B)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        {activeTab === 'B2B' && (
          <div className="mt-16 bg-white rounded-2xl p-8 border border-slate-200 shadow-lg text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Modelo Híbrido</h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Além da mensalidade, oferecemos modelos de comissão por conversão (R$ 0,30 a R$ 1,00 por uso) ou bônus por redução de devolução. Uma parceria onde todos ganham.
            </p>
            <button className="text-indigo-600 font-semibold hover:text-indigo-800 underline">
              Saiba mais sobre parcerias
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Pricing;