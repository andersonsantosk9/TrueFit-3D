import React from 'react';
import { Check, X as XIcon } from 'lucide-react';
import { PricingPlan } from '../types';

interface PricingCardProps {
  plan: PricingPlan;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
  return (
    <div className={`relative flex flex-col p-6 bg-white rounded-2xl shadow-xl transition-transform duration-300 hover:-translate-y-2 ${plan.highlight ? 'ring-2 ring-indigo-600 scale-105 z-10' : 'border border-slate-200'}`}>
      {plan.highlight && (
        <div className="absolute top-0 right-0 -mt-3 mr-3 px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold rounded-full uppercase tracking-wide shadow-md">
          Popular
        </div>
      )}
      
      <div className="mb-4">
        <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
        <p className="text-sm text-slate-500 mt-2 h-10">{plan.description}</p>
      </div>
      
      <div className="mb-6">
        <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
        {plan.period && <span className="text-slate-500 font-medium">/{plan.period}</span>}
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <div className={`flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center mt-0.5 ${feature.included ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
              {feature.included ? <Check className="h-3 w-3" /> : <XIcon className="h-3 w-3" />}
            </div>
            <span className={`ml-3 text-sm ${feature.included ? 'text-slate-700' : 'text-slate-400 line-through'}`}>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <button className={`w-full py-3 px-4 rounded-lg font-semibold transition-all shadow-sm ${
        plan.highlight 
          ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-indigo-200' 
          : 'bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50'
      }`}>
        {plan.cta}
      </button>
    </div>
  );
};

export default PricingCard;