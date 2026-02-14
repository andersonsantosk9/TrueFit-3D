import React, { useState, useEffect } from 'react';
import { Menu, X, Shirt, User, ShoppingBag, LogOut } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const checkUser = () => {
    const storedUser = localStorage.getItem('virtufit_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    checkUser();

    // Listen for storage events (login/logout from other tabs or components)
    window.addEventListener('storage', checkUser);
    return () => window.removeEventListener('storage', checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('virtufit_user');
    setUser(null);
    navigate('/');
    window.dispatchEvent(new Event('storage'));
  };

  const isActive = (path: string) => location.pathname === path ? "text-indigo-600 font-semibold" : "text-slate-600 hover:text-indigo-600";

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <Shirt className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">TrueFit 3D</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={isActive("/")}>Início</Link>
            <Link to="/fitting-room" className={isActive("/fitting-room")}>Provador Virtual</Link>
            <Link to="/pricing" className={isActive("/pricing")}>Planos</Link>
            <div className="flex items-center gap-4 ml-4">
              <button className="text-slate-500 hover:text-indigo-600">
                <ShoppingBag className="h-5 w-5" />
              </button>
              
              {user ? (
                <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                  <div className="text-right hidden lg:block">
                    <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                    <p className="text-xs text-slate-500">Premium</p>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full" />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                    title="Sair"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login">
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-colors flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Entrar
                  </button>
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50" onClick={() => setIsOpen(false)}>Início</Link>
            <Link to="/fitting-room" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50" onClick={() => setIsOpen(false)}>Provador</Link>
            <Link to="/pricing" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50" onClick={() => setIsOpen(false)}>Planos</Link>
            
            {user ? (
               <div className="px-3 py-3 border-t border-slate-100 mt-2">
                 <div className="flex items-center gap-3 mb-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                       {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">Logado</p>
                    </div>
                 </div>
                 <button onClick={handleLogout} className="w-full text-left flex items-center gap-2 text-red-600 font-medium text-sm">
                   <LogOut className="h-4 w-4" /> Sair
                 </button>
               </div>
            ) : (
               <Link to="/login" className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-indigo-50" onClick={() => setIsOpen(false)}>
                 Entrar
               </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;