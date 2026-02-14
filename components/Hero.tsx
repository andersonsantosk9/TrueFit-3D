import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Scan, ShieldCheck, TrendingUp } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>

          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">O provador do futuro</span>{' '}
                <span className="block text-indigo-600 xl:inline">é digital e inteligente.</span>
              </h1>
              <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Reduza trocas e aumente a confiança de compra. O TrueFit 3D usa inteligência artificial avançada para recomendar o tamanho perfeito em segundos.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link
                    to="/fitting-room"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg"
                  >
                    Experimentar Agora
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    to="/pricing"
                    className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg"
                  >
                    Ver Planos
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-slate-100 flex items-center justify-center overflow-hidden">
        {/* Abstract representation of scanning/fashion */}
        <div className="relative w-full h-full">
           <img 
            className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full opacity-90"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
            alt="Woman shopping clothes"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent lg:via-white/20"></div>
           
           {/* Floating Cards */}
           <div className="absolute bottom-10 left-10 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3 animate-bounce" style={{ animationDuration: '3s' }}>
             <div className="bg-green-100 p-2 rounded-full">
               <ShieldCheck className="text-green-600 h-6 w-6" />
             </div>
             <div>
               <p className="text-xs text-slate-500">Precisão</p>
               <p className="font-bold text-slate-800">98% de Acerto</p>
             </div>
           </div>

           <div className="absolute top-20 right-10 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3 animate-pulse">
             <div className="bg-purple-100 p-2 rounded-full">
               <Scan className="text-purple-600 h-6 w-6" />
             </div>
             <div>
               <p className="text-xs text-slate-500">Scan Corporal</p>
               <p className="font-bold text-slate-800">IA Ativa</p>
             </div>
           </div>
        </div>
      </div>

      {/* Features Grid Mini */}
      <div className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center p-4">
                    <Scan className="h-10 w-10 text-indigo-600 mb-3" />
                    <h3 className="font-bold text-lg">Scan 3D AI</h3>
                    <p className="text-slate-500 text-sm mt-2">Crie seu avatar digital em segundos usando apenas a câmera do celular.</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                    <TrendingUp className="h-10 w-10 text-indigo-600 mb-3" />
                    <h3 className="font-bold text-lg">Reduza Devoluções</h3>
                    <p className="text-slate-500 text-sm mt-2">Lojas parceiras veem uma queda de até 40% nas taxas de troca.</p>
                </div>
                <div className="flex flex-col items-center text-center p-4">
                    <ShieldCheck className="h-10 w-10 text-indigo-600 mb-3" />
                    <h3 className="font-bold text-lg">Compra Certa</h3>
                    <p className="text-slate-500 text-sm mt-2">Recomendações baseadas nas medidas reais da peça e do seu corpo.</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;