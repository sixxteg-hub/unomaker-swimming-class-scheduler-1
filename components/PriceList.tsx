import React from 'react';
import { Plan } from '../types';
import { CheckCircleIcon } from './icons';

interface PriceListProps {
  plans: Plan[];
  onSelectPlan: (plan: Plan) => void;
}

const PriceList: React.FC<PriceListProps> = ({ plans, onSelectPlan }) => {
  return (
    <section>
      <h2 className="text-2xl sm:text-3xl font-bold text-center text-blue-900 mb-6 sm:mb-8">Nossos Planos</h2>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {plans.map((item) => (
          <li
            key={item.name}
            className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md border border-blue-100 flex flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            <div className="p-6 text-center flex-grow">
              <div className="flex justify-center mb-3">
                 <CheckCircleIcon className="w-8 h-8 text-blue-800" />
              </div>
              <h3 className="text-xl font-semibold text-blue-900">{item.name}</h3>
              <p className="text-2xl sm:text-3xl font-bold text-blue-900 my-3">R$ {item.price.toFixed(2)}</p>
              <p className="text-blue-800">{item.description}</p>
            </div>
             <div className="p-4 bg-blue-50/50 rounded-b-2xl">
                <button
                    onClick={() => onSelectPlan(item)}
                    className="w-full px-6 py-3 bg-blue-900 text-white font-bold rounded-lg shadow-md hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-400"
                >
                    Selecionar Plano
                </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PriceList;