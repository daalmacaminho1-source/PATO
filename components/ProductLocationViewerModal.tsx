import React, { useState, useMemo } from 'react';
import VisaoGeralMap from './maps/VisaoGeralMap';
import ShelfDetailView from './maps/ShelfDetailView';
import XIcon from './icons/XIcon';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ArrowRightIcon from './icons/ArrowRightIcon';
import HelpCircleIcon from './icons/HelpCircleIcon';

interface ProductLocationViewerModalProps {
  onClose: () => void;
  locationString: string;
}

const parseLocation = (location: string) => {
  if (!location) return { shelfNumber: null, blockId: null };
  const match = location.match(/prateleira\s*(\S+)\s*-\s*bloco\s*(.+)/i);
  if (match && match.length === 3) {
    const shelfNumber = match[1];
    const blockId = match[2];
    return { shelfNumber, blockId };
  }
  return { shelfNumber: null, blockId: null };
};


const ProductLocationViewerModal: React.FC<ProductLocationViewerModalProps> = ({ onClose, locationString }) => {
  const [view, setView] = useState<'shelf' | 'block'>('shelf');
  const { shelfNumber, blockId } = useMemo(() => parseLocation(locationString), [locationString]);

  if (!shelfNumber || !blockId) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
          <h2 className="text-xl font-bold text-gray-800">Localização Inválida</h2>
          <p className="text-gray-600 mt-2">O formato da localização "{locationString}" não é reconhecido.</p>
          <button onClick={onClose} className="mt-6 w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700">
            Fechar
          </button>
        </div>
      </div>
    );
  }

  const renderHeader = () => (
     <div className="flex-shrink-0 flex items-start justify-between mb-4">
        <div className="flex items-center">
          {view === 'block' && (
             <button onClick={() => setView('shelf')} className="p-1 rounded-full text-gray-500 hover:bg-gray-200 mr-2" aria-label="Voltar">
                <ChevronLeftIcon className="w-6 h-6" />
              </button>
          )}
          <div>
             <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                {view === 'shelf' ? `Localização: Prateleira ${shelfNumber}` : `Detalhes: Bloco ${blockId}`}
             </h2>
             <p className="text-sm text-gray-500">
                {view === 'shelf' ? 'Visão geral do armazém.' : `Visão detalhada da prateleira ${shelfNumber}.`}
             </p>
          </div>
        </div>
        <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800" aria-label="Fechar">
          <XIcon className="w-6 h-6" />
        </button>
      </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true">
      <div className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 w-full max-w-4xl relative transform transition-all flex flex-col max-h-[90vh]">
        {renderHeader()}
        
        {view === 'shelf' ? (
          <div className="flex-grow w-full overflow-auto border border-gray-200 rounded-lg bg-gray-50">
            <VisaoGeralMap onSelectShelf={() => {}} selectedShelf={shelfNumber} />
          </div>
        ) : (
          <div className="flex-grow w-full overflow-auto flex justify-center items-center">
            <ShelfDetailView shelfNumber={shelfNumber} highlightedBlock={blockId} />
          </div>
        )}

        <div className="flex-shrink-0 mt-6 border-t pt-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600 flex items-center">
              <HelpCircleIcon className="w-5 h-5 mr-2 text-blue-500" />
              Este é um mapa apenas para visualização.
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <button onClick={onClose} className="px-6 py-2 w-full sm:w-auto bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-sm hover:bg-gray-300">
                Fechar
              </button>
              {view === 'shelf' && (
                <button onClick={() => setView('block')} className="px-6 py-2 w-full sm:w-auto bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 flex items-center justify-center">
                  Ver Bloco <ArrowRightIcon className="w-5 h-5 ml-2" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductLocationViewerModal;
