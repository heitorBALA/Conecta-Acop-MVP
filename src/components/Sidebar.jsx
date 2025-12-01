import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Calendar, BookOpen, LogOut } from 'lucide-react';
import logo from '../assets/logo.svg';

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'bg-acop-blue text-white shadow-lg' : 'text-gray-500 hover:bg-gray-100 hover:text-acop-blue';
  };

  return (
    <div className="h-screen w-20 bg-white/90 backdrop-blur-md shadow-2xl flex flex-col items-center py-6 fixed right-0 top-0 z-[2000] border-l border-gray-100">
      <div className="mb-10 transform hover:scale-110 transition-transform duration-300">
        <img src={logo} alt="Logo" className="w-12 h-12 drop-shadow-sm" />
      </div>
      
      <nav className="flex-1 flex flex-col gap-6 w-full px-3">
        <Link to="/home" className={`p-3 rounded-2xl flex justify-center transition-all duration-300 ${isActive('/home')}`} title="Mapa">
          <Home size={24} strokeWidth={2.5} />
        </Link>
        <Link to="/events" className={`p-3 rounded-2xl flex justify-center transition-all duration-300 ${isActive('/events')}`} title="Eventos">
          <Calendar size={24} strokeWidth={2.5} />
        </Link>
        <Link to="/history" className={`p-3 rounded-2xl flex justify-center transition-all duration-300 ${isActive('/history')}`} title="História">
          <BookOpen size={24} strokeWidth={2.5} />
        </Link>
      </nav>

      <div className="mt-auto mb-4 w-full px-3">
        <Link to="/" className="p-3 rounded-2xl flex justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all duration-300" title="Sair">
          <LogOut size={24} strokeWidth={2.5} />
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
