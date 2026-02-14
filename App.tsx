import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import FittingRoom from './components/FittingRoom';
import Login from './components/Login';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Pricing />
              </>
            } />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/fitting-room" element={<FittingRoom />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
               <div className="bg-indigo-600 p-1.5 rounded-lg">
                  <span className="text-white font-bold text-lg">T</span>
               </div>
               <span className="font-bold text-slate-900">TrueFit 3D</span>
            </div>
            <div className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} TrueFit 3D. Todos os direitos reservados.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;