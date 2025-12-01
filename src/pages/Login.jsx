import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import loginIllustration from '../assets/login-illustration.svg';
import logo from '../assets/logo.svg';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen flex bg-acop-bg overflow-hidden">
      {/* Left Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8 relative z-10">
        <div className="w-full max-w-md bg-white/50 backdrop-blur-lg p-10 rounded-3xl shadow-soft border border-white/60">
          <div className="text-center mb-8">
            <div className="bg-white w-24 h-24 rounded-full shadow-glow mx-auto mb-6 flex items-center justify-center">
                <img src={logo} alt="Logo" className="w-16 h-16" />
            </div>
            <h1 className="text-4xl font-bold text-acop-blue-dark tracking-tight">Conecta Acop</h1>
            <p className="text-gray-500 mt-2 font-medium">Sua cidade virtual, conectada.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-acop-blue focus:border-transparent transition-all outline-none shadow-sm"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Senha</label>
              <input
                type="password"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-acop-blue focus:border-transparent transition-all outline-none shadow-sm"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-acop-blue to-acop-blue-light text-white font-bold rounded-xl shadow-lg hover:shadow-glow transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Entrar
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-600">
            Não tem uma conta?{' '}
            <Link to="/signup" className="font-bold text-acop-blue hover:text-acop-blue-dark transition-colors">
              Cadastre-se agora
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Illustration */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-acop-blue-dark to-acop-blue items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-acop-green/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <img 
            src={loginIllustration} 
            alt="Login Illustration" 
            className="max-w-full h-auto relative z-10 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500" 
        />
      </div>
    </div>
  );
};

export default Login;
