import React from 'react';
import Sidebar from '../components/Sidebar';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

import { useNavigate } from 'react-router-dom';
import { events } from '../data/events';

const Events = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-acop-bg">
      <div className="flex-1 p-8 md:p-12 pr-24 overflow-y-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-2">Eventos em Acopiara</h1>
          <p className="text-gray-500 text-lg">Fique por dentro do que acontece na cidade.</p>
        </header>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map(event => (
            <div key={event.id} className="bg-white rounded-3xl shadow-soft overflow-hidden card-hover group border border-gray-100">
              <div className="h-40 bg-gradient-to-br from-acop-blue to-acop-green relative overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
                <div className="absolute bottom-4 left-6 text-white">
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full w-fit mb-2">
                        <Calendar size={14} />
                        <span className="text-xs font-bold tracking-wider">{event.date}</span>
                    </div>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="font-bold text-2xl mb-3 text-gray-800 group-hover:text-acop-blue transition-colors">{event.title}</h3>
                <div className="flex items-center text-gray-500 mb-4 text-sm font-medium">
                    <MapPin size={16} className="mr-1 text-acop-green" />
                    {event.location}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">{event.description}</p>
                
                <button 
                  onClick={() => navigate(`/events/${event.id}`)}
                  className="w-full py-3 rounded-xl bg-gray-50 text-acop-blue font-bold hover:bg-acop-blue hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  Ver Detalhes
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default Events;
