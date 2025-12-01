import React from 'react';
import Sidebar from '../components/Sidebar';

const History = () => {
  return (
    <div className="flex min-h-screen bg-acop-bg">
      <div className="flex-1 p-8 md:p-12 pr-24 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-soft overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-acop-blue-dark to-acop-blue h-64 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="text-center relative z-10 p-4">
                    <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">História de Acopiara</h1>
                    <div className="h-1 w-24 bg-acop-green mx-auto rounded-full mt-4"></div>
                </div>
            </div>
            
            <div className="p-10 md:p-16">
                <div className="prose prose-lg max-w-none text-gray-600">
                <p className="leading-loose text-justify first-letter:text-5xl first-letter:font-bold first-letter:text-acop-blue first-letter:mr-3 first-letter:float-left">
                    Acopiara é um município brasileiro do estado do Ceará, localizado na região Centro-Sul do estado. 
                    O Município foi criado, desmembrando-se do então distrito de Iguatu, pela Lei nº 1875, de 28 de setembro de 1921, 
                    com sede núcleo de Lages, então elevado a vila, e inaugurou-se a 14 de janeiro de 1922. 
                    Elevada a sede à categoria de cidade, em virtude do Dec. nº 448, de 20 de dezembro de 1938.
                </p>
                </div>
                
                <div className="mt-12 grid md:grid-cols-3 gap-6">
                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 text-center hover:shadow-md transition-shadow">
                        <span className="block text-3xl font-bold text-acop-blue mb-2">1921</span>
                        <span className="text-sm text-gray-600 font-medium uppercase tracking-wide">Fundação</span>
                        <p className="text-xs text-gray-500 mt-1">28 de Setembro</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center hover:shadow-md transition-shadow">
                        <span className="block text-3xl font-bold text-acop-green mb-2">1922</span>
                        <span className="text-sm text-gray-600 font-medium uppercase tracking-wide">Inauguração</span>
                        <p className="text-xs text-gray-500 mt-1">14 de Janeiro</p>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 text-center hover:shadow-md transition-shadow">
                        <span className="block text-3xl font-bold text-purple-600 mb-2">1938</span>
                        <span className="text-sm text-gray-600 font-medium uppercase tracking-wide">Cidade</span>
                        <p className="text-xs text-gray-500 mt-1">20 de Dezembro</p>
                    </div>
                </div>
            </div>
            </div>
        </div>
      </div>
      <Sidebar />
    </div>
  );
};

export default History;
