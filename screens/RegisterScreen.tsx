import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getProducts, addProduct } from '../data/products';
import ChevronLeftIcon from '../components/icons/ChevronLeftIcon';
import BarcodeIcon from '../components/icons/BarcodeIcon';
import LocationMapModal from '../components/LocationMapModal';

const RegisterScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [barcode, setBarcode] = useState('');
  const [internalCode, setInternalCode] = useState('');
  const [reference, setReference] = useState('');
  const [brand, setBrand] = useState('');
  const [quantity, setQuantity] = useState<number | ''>(1);
  const [height, setHeight] = useState('');
  const [location, setLocation] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '') {
      setQuantity('');
      return;
    }
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 0) {
      setQuantity(num);
    }
  };

  const adjustQuantity = (amount: number) => {
    setQuantity(prev => {
      const current = typeof prev === 'number' ? prev : 0;
      const newQuantity = current + amount;
      return newQuantity >= 0 ? newQuantity : 0;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !barcode || !location || !internalCode || !reference || !brand || quantity === '' || quantity < 0) {
      setError('Todos os campos obrigatórios, exceto Altura, devem ser preenchidos.');
      return;
    }

    const allProducts = getProducts();
    if (allProducts.some(p => p.internalCode === internalCode)) {
      setError('O Código Interno já existe. Por favor, use um código diferente.');
      return;
    }

    setError(null);
    addProduct({
      name,
      barcode,
      location,
      internalCode,
      reference,
      brand,
      quantity,
      height: height || undefined,
    });
    navigate('/pesquisar');
  };

  const handleSelectLocation = (selectedLocation: string) => {
    setLocation(selectedLocation);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4 group"
          >
            <ChevronLeftIcon className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
            Voltar para o Início
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Cadastrar Novo Produto</h1>
          <p className="text-lg text-gray-600 mt-2">
            Preencha os detalhes do produto e sua localização no estoque.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-xl shadow-md space-y-6">
          {error && <div className="p-3 bg-red-100 text-red-700 rounded-lg">{error}</div>}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Nome do Produto
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Parafuso Sextavado M12"
              />
            </div>

            <div>
              <label htmlFor="internalCode" className="block text-sm font-medium text-gray-700 mb-1">
                Código Interno
              </label>
              <input
                type="text"
                id="internalCode"
                value={internalCode}
                onChange={(e) => setInternalCode(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: P-S-M12"
              />
            </div>
            
            <div>
              <label htmlFor="reference" className="block text-sm font-medium text-gray-700 mb-1">
                Referência
              </label>
              <input
                type="text"
                id="reference"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: REF-001"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
                Marca
              </label>
              <input
                type="text"
                id="brand"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: CISER"
              />
            </div>
            
            <div>
              <label htmlFor="barcode" className="block text-sm font-medium text-gray-700 mb-1">
                Código de Barras
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="barcode"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Ex: 7890123456789"
                />
                <BarcodeIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                Quantidade
              </label>
              <div className="flex items-center">
                <button type="button" onClick={() => adjustQuantity(-1)} className="px-3 py-2 border border-gray-300 rounded-l-lg bg-gray-50 hover:bg-gray-100" aria-label="Diminuir quantidade">-</button>
                <input
                  type="number"
                  id="quantity"
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-full px-4 py-2 border-t border-b border-gray-300 text-center focus:ring-blue-500 focus:border-blue-500"
                  min="0"
                />
                <button type="button" onClick={() => adjustQuantity(1)} className="px-3 py-2 border border-gray-300 rounded-r-lg bg-gray-50 hover:bg-gray-100" aria-label="Aumentar quantidade">+</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
                Localização
              </label>
              <input
                type="text"
                id="location"
                readOnly
                value={location}
                onClick={() => setIsModalOpen(true)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 cursor-pointer"
                placeholder="Clique para selecionar no mapa"
              />
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-1">
                Altura <span className="text-gray-400">(Opcional)</span>
              </label>
              <input
                type="text"
                id="height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: Prateleira 3"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Cadastrar Produto
          </button>
        </form>
      </div>

      {isModalOpen && (
        <LocationMapModal 
          onClose={() => setIsModalOpen(false)}
          onSelect={handleSelectLocation}
        />
      )}
    </div>
  );
};

export default RegisterScreen;
