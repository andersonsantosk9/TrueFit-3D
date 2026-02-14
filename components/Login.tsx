import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Fingerprint, ScanFace, CheckCircle, ArrowRight, Loader2, User, ShieldCheck, ArrowLeft, Send, AlertCircle } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<'login' | 'forgot-password'>('login');
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepConnected, setKeepConnected] = useState(true);
  
  // Interaction States
  const [isLoading, setIsLoading] = useState(false);
  const [biometricStatus, setBiometricStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [authType, setAuthType] = useState<'face' | 'touch' | 'google' | 'email' | null>(null);
  const [recoverySent, setRecoverySent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Simulate logging in and saving user session
  const loginUser = (userData: any) => {
    localStorage.setItem('virtufit_user', JSON.stringify(userData));
    // Dispatch a custom event so Navbar updates immediately
    window.dispatchEvent(new Event('storage'));
    
    setTimeout(() => {
      navigate('/fitting-room');
    }, 1000);
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthType('email');
    setIsLoading(true);
    setErrorMessage(null);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      loginUser({
        name: email.split('@')[0] || "Usuário",
        email: email,
        avatar: null
      });
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setAuthType('google');
    setIsLoading(true);
    setErrorMessage(null);
    // Simulate Google Auth
    setTimeout(() => {
      setIsLoading(false);
      loginUser({
        name: "Usuário Google",
        email: "usuario@gmail.com",
        avatar: "https://lh3.googleusercontent.com/a/default-user" 
      });
    }, 1500);
  };

  const handleBiometricLogin = async (type: 'face' | 'touch') => {
    setAuthType(type);
    setBiometricStatus('scanning');
    setErrorMessage(null);

    // Check if WebAuthn is supported
    if (!window.PublicKeyCredential) {
      setBiometricStatus('error');
      setErrorMessage("Seu dispositivo não suporta autenticação biométrica web.");
      setTimeout(() => setBiometricStatus('idle'), 3000);
      return;
    }

    try {
      // 1. Create a challenge
      const challenge = new Uint8Array(32);
      window.crypto.getRandomValues(challenge);

      // 2. Trigger Native Authenticator (FaceID / TouchID)
      // We use 'create' here to simulate a registration/login flow that forces
      // the device's native prompt to appear immediately for demonstration.
      await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: {
            name: "TrueFit 3D",
          },
          user: {
            id: Uint8Array.from("USER_ID_123", c => c.charCodeAt(0)),
            name: "usuario@truefit3d.com",
            displayName: "Usuário TrueFit",
          },
          pubKeyCredParams: [{ alg: -7, type: "public-key" }],
          timeout: 60000,
          authenticatorSelection: {
            authenticatorAttachment: "platform", // Forces Platform Authenticator (FaceID/TouchID)
            userVerification: "required",        // Requires biometric check (not just PIN)
          },
          attestation: "direct"
        }
      });

      // 3. Success
      setBiometricStatus('success');
      setTimeout(() => {
        loginUser({
          name: "Usuário Biometria",
          email: "bio@truefit3d.com",
          avatar: null
        });
      }, 1000);

    } catch (error: any) {
      console.error("Biometric Auth Error:", error);
      setBiometricStatus('error');
      
      // Handle specific error cases
      if (error.name === 'NotAllowedError') {
        setErrorMessage("Acesso biométrico cancelado ou não permitido.");
      } else if (error.name === 'NotSupportedError') {
        setErrorMessage("Autenticador não suportado neste dispositivo.");
      } else {
        setErrorMessage("Falha na autenticação. Tente novamente.");
      }

      setTimeout(() => {
        setBiometricStatus('idle');
        setErrorMessage(null);
      }, 3000);
    }
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setRecoverySent(true);
    }, 1500);
  };

  if (view === 'forgot-password') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200 sm:rounded-2xl sm:px-10 border border-slate-100 relative">
            <button 
              onClick={() => { setView('login'); setRecoverySent(false); }}
              className="absolute top-4 left-4 text-slate-400 hover:text-slate-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            
            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-indigo-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Recuperar Senha</h2>
              <p className="mt-2 text-sm text-slate-600">
                {recoverySent 
                  ? "Verifique sua caixa de entrada." 
                  : "Digite seu e-mail para receber um link de redefinição segura."}
              </p>
            </div>

            {recoverySent ? (
              <div className="bg-green-50 p-4 rounded-lg flex flex-col items-center text-center animate-fade-in">
                <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
                <p className="text-green-800 font-medium">Link enviado com sucesso!</p>
                <p className="text-green-600 text-sm mt-1">Enviamos instruções para {email}</p>
                <button 
                  onClick={() => setView('login')}
                  className="mt-4 w-full bg-white border border-green-200 text-green-700 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors"
                >
                  Voltar ao Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotPassword} className="space-y-6">
                <div>
                  <label htmlFor="recovery-email" className="block text-sm font-medium text-slate-700">
                    E-mail cadastrado
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      id="recovery-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-slate-300 rounded-lg p-2.5 border outline-none"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-all disabled:opacity-70"
                >
                  {isLoading ? <Loader2 className="animate-spin h-5 w-5" /> : "Enviar Link"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-2">
          <div className="bg-indigo-600 p-3 rounded-xl shadow-lg shadow-indigo-200">
            <User className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="mt-4 text-center text-3xl font-extrabold text-slate-900">
          Acesso rápido e seguro
        </h2>
        <div className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-600">
          <ShieldCheck className="h-4 w-4 text-green-600" />
          <span>Seus dados estão protegidos</span>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200 sm:rounded-2xl sm:px-10 border border-slate-100">
          
          {errorMessage && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{errorMessage}</p>
            </div>
          )}

          {/* Biometric Section */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 text-center">
              Acesso Biométrico
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleBiometricLogin('face')}
                disabled={biometricStatus === 'scanning' || biometricStatus === 'error'}
                className={`relative group flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${
                  authType === 'face' && biometricStatus === 'scanning' 
                    ? 'border-indigo-500 bg-indigo-50 shadow-inner' 
                    : biometricStatus === 'error' && authType === 'face'
                      ? 'border-red-300 bg-red-50'
                      : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 hover:shadow-md'
                }`}
              >
                {authType === 'face' && biometricStatus === 'scanning' && (
                  <div className="absolute inset-0 border-2 border-indigo-500 rounded-xl animate-pulse"></div>
                )}
                
                {authType === 'face' && biometricStatus === 'success' ? (
                  <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
                ) : (
                  <ScanFace className={`h-8 w-8 mb-2 transition-colors ${authType === 'face' && biometricStatus === 'scanning' ? 'text-indigo-600' : 'text-slate-600 group-hover:text-indigo-600'}`} />
                )}
                <span className="text-xs font-medium text-slate-700">Entrar com Rosto</span>
              </button>

              <button
                onClick={() => handleBiometricLogin('touch')}
                disabled={biometricStatus === 'scanning' || biometricStatus === 'error'}
                className={`relative group flex flex-col items-center justify-center p-4 border rounded-xl transition-all ${
                  authType === 'touch' && biometricStatus === 'scanning' 
                    ? 'border-indigo-500 bg-indigo-50 shadow-inner' 
                    : biometricStatus === 'error' && authType === 'touch'
                      ? 'border-red-300 bg-red-50'
                      : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/50 hover:shadow-md'
                }`}
              >
                 {authType === 'touch' && biometricStatus === 'scanning' && (
                  <div className="absolute inset-0 border-2 border-indigo-500 rounded-xl animate-pulse"></div>
                )}

                {authType === 'touch' && biometricStatus === 'success' ? (
                  <CheckCircle className="h-8 w-8 text-green-500 mb-2" />
                ) : (
                  <Fingerprint className={`h-8 w-8 mb-2 transition-colors ${authType === 'touch' && biometricStatus === 'scanning' ? 'text-indigo-600' : 'text-slate-600 group-hover:text-indigo-600'}`} />
                )}
                <span className="text-xs font-medium text-slate-700">Entrar com Digital</span>
              </button>
            </div>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-400">Opções tradicionais</span>
            </div>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full mb-6 flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-300 rounded-lg shadow-sm bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-all hover:shadow"
          >
            {isLoading && authType === 'google' ? (
              <Loader2 className="animate-spin h-5 w-5 text-slate-400" />
            ) : (
              <>
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Entrar com Google
              </>
            )}
          </button>

          <form className="space-y-5" onSubmit={handleEmailLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                E-mail
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-slate-300 rounded-lg p-2.5 border outline-none"
                  placeholder="seu@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Senha
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-slate-300 rounded-lg p-2.5 border outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="keep-connected"
                  name="keep-connected"
                  type="checkbox"
                  checked={keepConnected}
                  onChange={(e) => setKeepConnected(e.target.checked)}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded cursor-pointer"
                />
                <label htmlFor="keep-connected" className="ml-2 block text-sm text-slate-900 cursor-pointer">
                  Manter conectado
                </label>
              </div>

              <div className="text-sm">
                <button 
                  type="button"
                  onClick={() => setView('forgot-password')}
                  className="font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Esqueceu a senha?
                </button>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isLoading && authType === 'email' ? (
                  <Loader2 className="animate-spin h-5 w-5" />
                ) : (
                  <span className="flex items-center gap-2">
                    Entrar com E-mail <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </button>
            </div>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-xs text-slate-500">
              Ao entrar, você concorda com nossos <a href="#" className="text-indigo-600 hover:underline">Termos de Uso</a> e <a href="#" className="text-indigo-600 hover:underline">Política de Privacidade</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;