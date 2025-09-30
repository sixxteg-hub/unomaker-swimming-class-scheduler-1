
import React, { useState } from 'react';
import { UserIcon, LockClosedIcon, EyeIcon, EyeSlashIcon } from './icons';

interface UserLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

const UserLogin: React.FC<UserLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would be a secure API call.
    const isGessica = username === 'gessica' && password === 'unomaker@2024';
    const isUnomaker = username === 'unomaker' && password === 'unomaker2024';

    if (isGessica || isUnomaker) {
      setError('');
      onLoginSuccess();
    } else {
      setError('Usuário ou senha inválidos.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Área Restrita</h2>
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
        <div>
          <label htmlFor="username" className="block text-sm font-semibold text-blue-800 mb-2">
            Usuário
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-400">
              <UserIcon className="w-5 h-5" />
            </div>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full bg-white/80 text-blue-900 placeholder-blue-400 rounded-xl border-2 border-transparent focus:border-amber-500 focus:ring-amber-500 py-3 pl-12 pr-4 transition duration-300"
              placeholder="usuário"
            />
          </div>
        </div>
        <div>
          <label htmlFor="password" aria-label="Senha" className="block text-sm font-semibold text-blue-800 mb-2">
            Senha
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-400">
                <LockClosedIcon className="w-5 h-5" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-white/80 text-blue-900 placeholder-blue-400 rounded-xl border-2 border-transparent focus:border-amber-500 focus:ring-amber-500 py-3 pl-12 pr-12 transition duration-300"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-blue-400 hover:text-blue-600"
              aria-label={showPassword ? "Esconder senha" : "Mostrar senha"}
              title={showPassword ? "Esconder senha" : "Mostrar senha"}
            >
              {showPassword ? (
                <EyeSlashIcon className="w-6 h-6" />
              ) : (
                <EyeIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
        
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        <div className="flex flex-col space-y-4">
            <button
            type="submit"
            className="w-full py-3 px-6 bg-blue-900 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-amber-400"
            >
            Entrar
            </button>
            <button
            type="button"
            onClick={onCancel}
            className="w-full py-3 px-6 bg-gray-200 text-blue-800 font-bold rounded-xl hover:bg-gray-300 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
            Cancelar
            </button>
        </div>
      </form>
    </div>
  );
};

export default UserLogin;