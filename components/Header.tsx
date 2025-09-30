import React from 'react';
import { SunIcon } from './icons';

interface HeaderProps {
  imageUrl: string;
}

const Header: React.FC<HeaderProps> = ({ imageUrl }) => {

  return (
    <div 
      className="relative w-full h-[280px] sm:h-[320px] bg-cover bg-center"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      {/* Darkening overlay for better text contrast */}
      <div className="absolute inset-0 bg-blue-900/40"></div>
      
      <header className="relative z-10 text-center h-full flex flex-col justify-center items-center p-4 sm:p-6">
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-2 bg-amber-400 text-blue-900 text-sm font-bold px-4 py-2 rounded-full shadow-lg">
            <SunIcon className="w-5 h-5" />
            Piscina Aquecida
          </span>
        </div>
        
        <h1 className="font-bold text-4xl sm:text-5xl text-white" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
          Aulas de Natação UnoMaker
        </h1>
        <p className="mt-2 text-lg text-white/90" style={{ textShadow: '1px 1px 3px rgba(0,0,0,0.5)'}}>
          Mergulhe em uma nova experiência de aprendizado e diversão!
        </p>
        
      </header>
    </div>
  );
};

export default Header;