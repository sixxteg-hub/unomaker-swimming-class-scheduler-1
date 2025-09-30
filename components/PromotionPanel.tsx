import React from 'react';
import { MegaphoneIcon } from './icons';

const PromotionPanel: React.FC = () => {
  const handleScrollToBooking = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const bookingSection = document.getElementById('booking-section');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };
  
  return (
    <section className="mt-8 sm:mt-10 bg-gradient-to-r from-amber-300 to-yellow-400 p-6 sm:p-8 rounded-2xl shadow-lg border-2 border-white/50 text-center transform hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-center items-center gap-4 mb-4">
        <MegaphoneIcon className="w-8 h-8 text-blue-900" />
        <h3 className="text-xl sm:text-2xl font-bold text-blue-900">Promoção Especial de Inverno!</h3>
      </div>
      <p className="text-base sm:text-lg text-blue-800 mb-6 max-w-2xl mx-auto">
        Garanta a vaga do seu filho com <strong>20% de desconto</strong> no Plano Trimestral! Válido para novas matrículas este mês.
      </p>
      <a
        href="#booking-section"
        onClick={handleScrollToBooking}
        className="inline-block px-8 py-3 bg-blue-900 text-white font-bold rounded-full shadow-lg hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-400"
      >
        Quero o Desconto!
      </a>
    </section>
  );
};

export default PromotionPanel;