import React, { useState } from 'react';
import VisaoGeralMap from './maps/VisaoGeralMap';
import ShelfDetailView from './maps/ShelfDetailView';
import XIcon from './icons/XIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';

interface LocationMapModalProps {
  onClose: () => void;
  onSelect: (location: string) => void;
}

const LocationMapModal: React.FC<LocationMapModalProps> = ({ onClose, onSelect }) => {
  const [view, setView] = useState<'shelf' | 'block'>('shelf');
  const [selectedShelf, setSelectedShelf] = useState<string | null>(null);

  const handleNext = () => {
    if (selectedShelf) {
      setView('block');
    }
  };

  const handleBack = () => {
    setView('shelf');
  };

  const handleBlockSelect = (blockId: string) => {
    if (selectedShelf) {
      const locationString = `Prateleira ${selectedShelf} - Bloco ${blockId}`;
      onSelect(locationString);
      onClose();
    }
  };

  const renderHeader = () => (
     <div className="flex-shrink-0 flex items-start justify-between mb-4">
        <div className="flex items-center">
          {view === 'block' && (
             <button
                onClick={handleBack}
                className="p-1 rounded-full text-gray-500 hover:bg-gray-200 mr-2"
                aria-label="Voltar"
              >
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
          )}
          <div>
             <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                {view === 'shelf' ? 'Selecionar Prateleira' : `Prateleira ${selectedShelf} - Selecionar Bloco`}
             </h2>
             <p className="text-sm text-gray-500">
                {view === 'shelf' ? 'Clique em uma prateleira e depois em "Avançar".' : 'Clique em um bloco para finalizar a seleção.'}
             </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800"
          aria-label="Fechar"
        >
          <XIcon className="w-6 h-6" />
        </button>
      </div>
  );

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 w-full max-w-4xl relative transform transition-all flex flex-col max-h-[90vh]">
        {renderHeader()}
        
        {view === 'shelf' ? (
          <div className="flex-grow w-full overflow-auto border border-gray-200 rounded-lg bg-gray-50">
            <VisaoGeralMap onSelectShelf={setSelectedShelf} selectedShelf={selectedShelf || undefined} />
          </div>
        ) : (
          selectedShelf && <div className="flex-grow w-full overflow-auto flex justify-center items-center"><ShelfDetailView shelfNumber={selectedShelf} onSelectBlock={handleBlockSelect} /></div>
        )}

        {view === 'shelf' && (
            <div className="flex-shrink-0 mt-6 border-t pt-4">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="text-sm text-gray-600">
                        <strong>Prateleira Selecionada: </strong>
                        <span className="font-bold text-lg text-blue-600 ml-2">
                        {selectedShelf ? selectedShelf : 'Nenhuma'}
                        </span>
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <button
                            onClick={onClose}
                            className="px-6 py-2 w-full sm:w-auto bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                        onClick={handleNext}
                        disabled={!selectedShelf}
                        className="px-6 py-2 w-full sm:w-auto bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors"
                        >
                        Avançar
                        </button>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default LocationMapModal;
