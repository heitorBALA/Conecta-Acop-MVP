import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { events } from '../data/events';
import { Calendar, MapPin, ArrowLeft, Share2 } from 'lucide-react';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === parseInt(id));

  if (!event) {
    return (
      <div className="flex min-h-screen bg-acop-bg items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Evento não encontrado</h2>
          <button onClick={() => navigate('/events')} className="mt-4 text-acop-blue hover:underline">
            Voltar para Eventos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-acop-bg">
      <div className="flex-1 p-8 md:p-12 pr-24 overflow-y-auto">
        <button 
          onClick={() => navigate('/events')}
          className="flex items-center text-gray-500 hover:text-acop-blue transition-colors mb-8 font-medium"
        >
          <ArrowLeft size={20} className="mr-2" />
          Voltar
        </button>

        <div className="bg-white rounded-3xl shadow-soft overflow-hidden border border-gray-100 max-w-4xl mx-auto">
          <div className="h-64 md:h-80 relative">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-8 left-8 text-white">
              <div className="flex items-center gap-2 bg-acop-blue/90 backdrop-blur-md px-4 py-1.5 rounded-full w-fit mb-4 shadow-lg">
                <Calendar size={16} />
                <span className="text-sm font-bold tracking-wider">{event.date}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-shadow-lg">{event.title}</h1>
            </div>
          </div>

          <div className="p-10 md:p-12">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Sobre o Evento</h2>
                <p className="text-gray-600 leading-loose text-lg">
                  {event.description}
                </p>
                
                <div className="mt-8 pt-8 border-t border-gray-100">
                   <h3 className="font-bold text-gray-800 mb-4">Localização</h3>
                   <div className="flex items-center text-acop-blue font-medium text-lg bg-blue-50 p-4 rounded-xl w-fit">
                      <MapPin size={24} className="mr-3" />
                      {event.location}
                   </div>
                </div>
              </div>

              <div className="w-full md:w-80 space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h3 className="font-bold text-gray-800 mb-4">Detalhes</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Data</span>
                      <span className="font-medium text-gray-800">{event.date}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Horário</span>
                      <span className="font-medium text-gray-800">19:00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Entrada</span>
                      <span className="font-medium text-green-600">Gratuita</span>
                    </div>
                  </div>
                  <button className="w-full mt-6 py-3 bg-acop-blue text-white rounded-xl font-bold hover:bg-acop-blue-dark transition-colors shadow-lg shadow-blue-200">
                    Confirmar Presença
                  </button>
                </div>

                <button className="w-full py-3 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:border-acop-blue hover:text-acop-blue transition-all flex items-center justify-center gap-2">
                  <Share2 size={20} />
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default EventDetails;
