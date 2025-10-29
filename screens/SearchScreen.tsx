import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, Product } from '../data/products';
import ChevronLeftIcon from '../components/icons/ChevronLeftIcon';
import SearchIcon from '../components/icons/SearchIcon';
import ProductLocationViewerModal from '../components/ProductLocationViewerModal';

const SearchScreen: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const allProducts = useMemo(() => getProducts(), []);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return allProducts;
    }
    return allProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.barcode.includes(searchTerm) ||
        product.internalCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allProducts]);

  const handleViewLocation = (location: string) => {
    setSelectedLocation(location);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedLocation(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4 group"
          >
            <ChevronLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Voltar para o Início
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Pesquisar Produtos</h1>
          <p className="text-lg text-gray-600 mt-2">
            Encontre produtos pelo nome, códigos, referência ou marca.
          </p>
        </header>

        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Digite para pesquisar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <li key={product.id} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="flex-grow">
                      <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">{product.brand}</p>
                      <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1 text-sm text-gray-500">
                        <p><strong>Cód. Interno:</strong> <span className="font-mono">{product.internalCode}</span></p>
                        <p><strong>Cód. Barras:</strong> <span className="font-mono">{product.barcode}</span></p>
                        <p><strong>Referência:</strong> {product.reference}</p>
                        <p><strong>Quantidade:</strong> <span className="font-semibold text-gray-700">{product.quantity}</span></p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 mt-4 sm:mt-0 sm:ml-4 self-center">
                      <button
                        onClick={() => handleViewLocation(product.location)}
                        className="px-4 py-2 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors whitespace-nowrap"
                      >
                        Ver Localização
                      </button>
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <li className="p-6 text-center text-gray-500">
                Nenhum produto encontrado.
              </li>
            )}
          </ul>
        </div>
      </div>
      {isModalOpen && selectedLocation && (
        <ProductLocationViewerModal
          onClose={handleCloseModal}
          locationString={selectedLocation}
        />
      )}
    </div>
  );
};

export default SearchScreen;
