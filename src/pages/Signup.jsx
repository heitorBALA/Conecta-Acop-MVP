import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-acop-blue-dark via-acop-blue to-acop-green-dark p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-acop-green/20 rounded-full blur-xl animate-pulse delay-700"></div>
      </div>

      <div className="bg-white/95 backdrop-blur-xl w-full max-w-md rounded-3xl shadow-2xl overflow-hidden z-10 border border-white/50">
        <div className="p-8 md:p-10">
          <div className="text-center mb-8">
            <img src={logo} alt="Logo" className="w-16 h-16 mx-auto mb-4 drop-shadow-md" />
            <h2 className="text-3xl font-bold text-gray-800">Crie sua conta</h2>
            <p className="text-gray-500 mt-1">Junte-se ao Conecta Acop hoje</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome Completo</label>
              <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-acop-blue focus:bg-white transition-all outline-none" placeholder="João da Silva" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-acop-blue focus:bg-white transition-all outline-none" placeholder="joao@exemplo.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha</label>
              <input type="password" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-acop-blue focus:bg-white transition-all outline-none" placeholder="••••••••" />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 px-4 mt-4 bg-acop-blue hover:bg-acop-blue-dark text-white font-bold rounded-xl shadow-lg hover:shadow-glow transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Cadastrar
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            <Link to="/" className="text-sm font-medium text-acop-blue hover:text-acop-blue-dark transition-colors">
              Já tem uma conta? <span className="font-bold">Faça login</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
