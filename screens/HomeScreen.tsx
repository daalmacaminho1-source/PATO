import React from 'react';
import ActionCard from '../components/ActionCard';
import PackageSearchIcon from '../components/icons/PackageSearchIcon';
import PlusCircleIcon from '../components/icons/PlusCircleIcon';

const HomeScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center min-h-screen p-4 bg-gray-50">
      <div className="flex-grow flex flex-col items-center justify-center w-full">
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 tracking-tight">
            Controle de Estoque
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-500">
            Gerencie e localize seus produtos com facilidade.
          </p>
        </header>
        <main className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full max-w-4xl">
          <ActionCard
            to="/pesquisar"
            icon={<PackageSearchIcon className="w-16 h-16" />}
            label="Pesquisar Produto"
          />
          <ActionCard
            to="/cadastrar"
            icon={<PlusCircleIcon className="w-16 h-16" />}
            label="Cadastrar Produto"
          />
        </main>
      </div>
      <footer className="w-full text-center text-gray-400 text-sm py-4">
        <p>&copy; {new Date().getFullYear()} Sistema de Gerenciamento de Estoque. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default HomeScreen;
