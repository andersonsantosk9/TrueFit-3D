import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, Ruler, Sparkles, AlertCircle, CheckCircle, Save, Scan, User, RefreshCw, Shirt } from 'lucide-react';
import { analyzeFit, generateTryOnPreview } from '../services/geminiService';
import { FitAnalysisResult } from '../types';

const FittingRoom: React.FC = () => {
  // Load initial state from localStorage if available
  const [height, setHeight] = useState(() => localStorage.getItem('virtufit_height') || '');
  const [weight, setWeight] = useState(() => localStorage.getItem('virtufit_weight') || '');
  const [preference, setPreference] = useState(() => localStorage.getItem('virtufit_preference') || 'Regular (Padrão)');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  const [step, setStep] = useState(1);
  const [image, setImage] = useState<string | null>(null);
  const [garment, setGarment] = useState('Camiseta Básica');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<FitAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Avatar generation states
  const [isGeneratingAvatar, setIsGeneratingAvatar] = useState(false);
  const [avatarImage, setAvatarImage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Save to localStorage automatically when fields change
  useEffect(() => {
    localStorage.setItem('virtufit_height', height);
    localStorage.setItem('virtufit_weight', weight);
    localStorage.setItem('virtufit_preference', preference);
  }, [height, weight, preference]);

  const handleSaveProfile = () => {
    localStorage.setItem('virtufit_height', height);
    localStorage.setItem('virtufit_weight', weight);
    localStorage.setItem('virtufit_preference', preference);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!height || !weight) {
      setError("Por favor, preencha altura e peso.");
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    setAvatarImage(null);
    
    try {
      const analysis = await analyzeFit(image, height, weight, garment, preference);
      setResult(analysis);
      setStep(3);
    } catch (err) {
      setError("Erro ao conectar com a IA. Tente novamente.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleGenerateAvatar = async () => {
    if (!result) return;
    setIsGeneratingAvatar(true);
    try {
      const userDesc = `Pessoa com ${height}cm de altura e ${weight}kg`;
      const generatedImg = await generateTryOnPreview(garment, userDesc, preference);
      if (generatedImg) {
        setAvatarImage(generatedImg);
      } else {
        setError("Não foi possível gerar a visualização. Tente novamente.");
      }
    } catch (e) {
      setError("Erro ao gerar avatar.");
    } finally {
      setIsGeneratingAvatar(false);
    }
  };

  const reset = () => {
    setStep(1);
    setResult(null);
    setImage(null);
    setAvatarImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-slate-900">Provador Virtual AI</h1>
          <p className="mt-2 text-slate-600">Scan corporal, medidas precisas e simulação de look.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          {/* Progress Bar */}
          <div className="bg-slate-100 h-2 w-full">
            <div 
              className="bg-indigo-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>

          <div className="p-8">
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <Ruler className="text-indigo-600" />
                    Perfil Corporal
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Altura (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="Ex: 175"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Peso (kg)</label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="Ex: 70"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Peça para Simulação</label>
                  <select 
                    value={garment}
                    onChange={(e) => setGarment(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                  >
                    <option>Camiseta Básica</option>
                    <option>Calça Jeans Slim</option>
                    <option>Vestido de Festa</option>
                    <option>Jaqueta de Couro</option>
                    <option>Camisa Social</option>
                    <option>Blazer Alfaiataria</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferência de Caimento</label>
                  <div className="flex flex-wrap gap-4">
                    {['Justo', 'Regular (Padrão)', 'Oversized'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setPreference(opt)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          preference === opt 
                            ? 'bg-indigo-600 text-white border-indigo-600' 
                            : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center pt-4 gap-4">
                  <div className="flex flex-col items-start w-full md:w-auto">
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium px-4 py-2 rounded-lg hover:bg-indigo-50 transition-colors w-full md:w-auto justify-center"
                    >
                      <Save className="h-5 w-5" />
                      Salvar Perfil
                    </button>
                    {showSaveSuccess && (
                      <span className="text-green-600 text-sm flex items-center gap-1 mt-1 pl-0 md:pl-4 transition-all duration-300">
                        <CheckCircle className="h-3 w-3" />
                        Salvo com sucesso!
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setStep(2)}
                    className="w-full md:w-auto bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                  >
                    Próximo Passo
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-slate-800 mb-2">Scan Corporal AI (Opcional)</h2>
                  <p className="text-slate-500 text-sm">Envie uma foto de corpo inteiro para ativar a medição inteligente.</p>
                </div>

                <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-10 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer relative overflow-hidden"
                     onClick={() => !isAnalyzing && fileInputRef.current?.click()}>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                  
                  {isAnalyzing && (
                    <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm flex flex-col items-center justify-center">
                       <div className="relative w-full h-1 bg-indigo-200 overflow-hidden mb-4 max-w-xs rounded">
                         <div className="absolute top-0 left-0 h-full bg-indigo-600 animate-pulse w-full"></div>
                       </div>
                       <p className="text-indigo-600 font-bold animate-pulse">Escaneando medidas...</p>
                    </div>
                  )}

                  {image ? (
                    <div className="relative group">
                      <img src={image} alt="Preview" className="h-64 object-contain rounded-lg shadow-md transition-opacity" style={{ opacity: isAnalyzing ? 0.5 : 1 }} />
                      
                      {/* Scanning Line Effect */}
                      {isAnalyzing && (
                         <div className="absolute top-0 left-0 w-full h-1 bg-green-400 shadow-[0_0_15px_rgba(74,222,128,0.8)] animate-[scan_2s_ease-in-out_infinite]"></div>
                      )}

                      {!isAnalyzing && (
                        <button 
                          onClick={(e) => { e.stopPropagation(); setImage(null); }}
                          className="absolute -top-3 -right-3 bg-red-500 text-white p-1 rounded-full shadow-md hover:bg-red-600"
                        >
                          <AlertCircle size={20} />
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                        <Scan className="h-8 w-8 text-indigo-600" />
                      </div>
                      <p className="font-medium text-slate-900">Clique para enviar foto</p>
                      <p className="text-xs text-slate-500 mt-2">Nós respeitamos sua privacidade</p>
                    </>
                  )}
                </div>

                <style>{`
                  @keyframes scan {
                    0% { top: 0%; }
                    50% { top: 100%; }
                    100% { top: 0%; }
                  }
                `}</style>

                {error && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-sm">
                    <AlertCircle size={16} />
                    {error}
                  </div>
                )}

                <div className="flex justify-between pt-4">
                  <button
                    onClick={() => setStep(1)}
                    disabled={isAnalyzing}
                    className="text-slate-500 font-medium hover:text-slate-800 disabled:opacity-50"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 disabled:opacity-70 flex items-center gap-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Sparkles className="animate-spin h-4 w-4" />
                        Processando Scan...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Analisar Caimento
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && result && (
              <div className="space-y-8 animate-fade-in">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center p-3 bg-green-100 rounded-full mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Análise Completa</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Size Card */}
                  <div className="md:col-span-1 space-y-4">
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl p-6 text-white text-center shadow-lg">
                      <p className="text-indigo-100 text-sm font-medium uppercase tracking-wider mb-2">Tamanho Recomendado</p>
                      <div className="text-6xl font-extrabold mb-2">{result.sizeRecommendation}</div>
                      <div className="inline-flex items-center gap-1 bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                        <Scan className="w-3 h-3" />
                        {result.confidence}% Match
                      </div>
                    </div>

                    {/* Estimated Measurements Card */}
                    {result.estimatedMeasurements && (
                      <div className="bg-slate-900 text-slate-300 rounded-xl p-5 shadow-lg border border-slate-800">
                        <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
                          <Scan className="w-4 h-4 text-indigo-400" />
                          Medidas Detectadas
                        </h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span>Ombros</span>
                            <span className="text-white font-mono">{result.estimatedMeasurements.shoulders}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span>Peitoral</span>
                            <span className="text-white font-mono">{result.estimatedMeasurements.chest}</span>
                          </div>
                          <div className="flex justify-between border-b border-slate-800 pb-2">
                            <span>Cintura</span>
                            <span className="text-white font-mono">{result.estimatedMeasurements.waist}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Quadril</span>
                            <span className="text-white font-mono">{result.estimatedMeasurements.hips}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Analysis & Visualizer */}
                  <div className="md:col-span-2 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                      <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <User className="h-4 w-4 text-indigo-600" />
                        Análise de Caimento
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-4">
                        {result.fitAnalysis}
                      </p>
                      
                      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg">
                         <h4 className="text-amber-800 font-medium text-sm mb-1">Dica de Estilo</h4>
                         <p className="text-amber-700 text-sm italic">"{result.styleAdvice}"</p>
                      </div>
                    </div>

                    {/* Virtual Avatar Generator */}
                    <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                          <Shirt className="h-5 w-5" />
                          Visualizar no Avatar (Beta)
                        </h3>
                        {!avatarImage && (
                          <button
                            onClick={handleGenerateAvatar}
                            disabled={isGeneratingAvatar}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 disabled:opacity-70"
                          >
                            {isGeneratingAvatar ? <RefreshCw className="animate-spin h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                            Gerar Look
                          </button>
                        )}
                      </div>

                      {isGeneratingAvatar && (
                        <div className="h-64 flex flex-col items-center justify-center bg-white rounded-lg border-2 border-dashed border-indigo-200">
                          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                          <p className="text-indigo-600 font-medium">Criando seu avatar...</p>
                        </div>
                      )}

                      {avatarImage && (
                        <div className="relative animate-fade-in">
                          <img src={avatarImage} alt="Generated Look" className="w-full h-96 object-cover rounded-lg shadow-md" />
                          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur text-white px-3 py-1 rounded-full text-xs">
                             Imagem gerada por IA
                          </div>
                          <button 
                            onClick={() => setAvatarImage(null)}
                            className="absolute top-4 right-4 bg-white/90 text-slate-700 p-2 rounded-full hover:bg-white"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </button>
                        </div>
                      )}

                      {!avatarImage && !isGeneratingAvatar && (
                        <div className="h-32 flex items-center justify-center text-center p-4">
                          <p className="text-indigo-400 text-sm">Clique em "Gerar Look" para ver uma simulação realista desta peça com suas características físicas.</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-8">
                  <button
                    onClick={reset}
                    className="text-indigo-600 font-medium hover:text-indigo-800 underline flex items-center gap-2"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Fazer nova análise
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FittingRoom;