import React from 'react';

interface Shelf {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  labelX: number;
  labelY: number;
}

const SHELF_DATA_54: Shelf[] = [
  // Top horizontal bars (52, 53, 54)
  { id: '52', x: 20, y: 20, width: 125, height: 30, labelX: 82.5, labelY: 35 },
  { id: '53', x: 165, y: 20, width: 125, height: 30, labelX: 227.5, labelY: 35 },
  { id: '54', x: 310, y: 20, width: 125, height: 30, labelX: 372.5, labelY: 35 },

  // Row 1 (41-51)
  { id: '41', x: 20, y: 70, width: 25, height: 80, labelX: 32.5, labelY: 110 },
  { id: '42', x: 50, y: 70, width: 25, height: 80, labelX: 62.5, labelY: 110 },
  { id: '43', x: 95, y: 70, width: 25, height: 80, labelX: 107.5, labelY: 110 },
  { id: '44', x: 125, y: 70, width: 25, height: 80, labelX: 137.5, labelY: 110 },
  { id: '45', x: 170, y: 70, width: 25, height: 80, labelX: 182.5, labelY: 110 },
  { id: '46', x: 200, y: 70, width: 25, height: 80, labelX: 212.5, labelY: 110 },
  { id: '47', x: 245, y: 70, width: 25, height: 80, labelX: 257.5, labelY: 110 },
  { id: '48', x: 275, y: 70, width: 25, height: 80, labelX: 287.5, labelY: 110 },
  { id: '49', x: 320, y: 70, width: 25, height: 80, labelX: 332.5, labelY: 110 },
  { id: '50', x: 350, y: 70, width: 25, height: 80, labelX: 362.5, labelY: 110 },
  { id: '51', x: 395, y: 70, width: 25, height: 80, labelX: 407.5, labelY: 110 },
  
  // Row 2 (30-40)
  { id: '30', x: 20, y: 170, width: 25, height: 80, labelX: 32.5, labelY: 210 },
  { id: '31', x: 50, y: 170, width: 25, height: 80, labelX: 62.5, labelY: 210 },
  { id: '32', x: 95, y: 170, width: 25, height: 80, labelX: 107.5, labelY: 210 },
  { id: '33', x: 125, y: 170, width: 25, height: 80, labelX: 137.5, labelY: 210 },
  { id: '34', x: 170, y: 170, width: 25, height: 80, labelX: 182.5, labelY: 210 },
  { id: '35', x: 200, y: 170, width: 25, height: 80, labelX: 212.5, labelY: 210 },
  { id: '36', x: 245, y: 170, width: 25, height: 80, labelX: 257.5, labelY: 210 },
  { id: '37', x: 275, y: 170, width: 25, height: 80, labelX: 287.5, labelY: 210 },
  { id: '38', x: 320, y: 170, width: 25, height: 80, labelX: 332.5, labelY: 210 },
  { id: '39', x: 350, y: 170, width: 25, height: 80, labelX: 362.5, labelY: 210 },
  { id: '40', x: 395, y: 170, width: 25, height: 80, labelX: 407.5, labelY: 210 },
  
  // Row 3 (19-29)
  { id: '19', x: 20, y: 270, width: 25, height: 80, labelX: 32.5, labelY: 310 },
  { id: '20', x: 50, y: 270, width: 25, height: 80, labelX: 62.5, labelY: 310 },
  { id: '21', x: 95, y: 270, width: 25, height: 80, labelX: 107.5, labelY: 310 },
  { id: '22', x: 125, y: 270, width: 25, height: 80, labelX: 137.5, labelY: 310 },
  { id: '23', x: 170, y: 270, width: 25, height: 80, labelX: 182.5, labelY: 310 },
  { id: '24', x: 200, y: 270, width: 25, height: 80, labelX: 212.5, labelY: 310 },
  { id: '25', x: 245, y: 270, width: 25, height: 80, labelX: 257.5, labelY: 310 },
  { id: '26', x: 275, y: 270, width: 25, height: 80, labelX: 287.5, labelY: 310 },
  { id: '27', x: 320, y: 270, width: 25, height: 80, labelX: 332.5, labelY: 310 },
  { id: '28', x: 350, y: 270, width: 25, height: 80, labelX: 362.5, labelY: 310 },
  { id: '29', x: 395, y: 270, width: 25, height: 80, labelX: 407.5, labelY: 310 },
  
  // Row 4 (9, 10-18)
  { id: '9', x: 20, y: 370, width: 25, height: 80, labelX: 32.5, labelY: 410 },
  { id: '10', x: 95, y: 370, width: 25, height: 80, labelX: 107.5, labelY: 410 },
  { id: '11', x: 125, y: 370, width: 25, height: 80, labelX: 137.5, labelY: 410 },
  { id: '12', x: 170, y: 370, width: 25, height: 80, labelX: 182.5, labelY: 410 },
  { id: '13', x: 200, y: 370, width: 25, height: 80, labelX: 212.5, labelY: 410 },
  { id: '14', x: 245, y: 370, width: 25, height: 80, labelX: 257.5, labelY: 410 },
  { id: '15', x: 275, y: 370, width: 25, height: 80, labelX: 287.5, labelY: 410 },
  { id: '16', x: 320, y: 370, width: 25, height: 80, labelX: 332.5, labelY: 410 },
  { id: '17', x: 350, y: 370, width: 25, height: 80, labelX: 362.5, labelY: 410 },
  { id: '18', x: 395, y: 370, width: 25, height: 80, labelX: 407.5, labelY: 410 },
  
  // Row 5 (1-8)
  { id: '1', x: 95, y: 470, width: 25, height: 80, labelX: 107.5, labelY: 510 },
  { id: '2', x: 125, y: 470, width: 25, height: 80, labelX: 137.5, labelY: 510 },
  { id: '3', x: 170, y: 470, width: 25, height: 80, labelX: 182.5, labelY: 510 },
  { id: '4', x: 200, y: 470, width: 25, height: 80, labelX: 212.5, labelY: 510 },
  { id: '5', x: 245, y: 470, width: 25, height: 80, labelX: 257.5, labelY: 510 },
  { id: '6', x: 275, y: 470, width: 25, height: 80, labelX: 287.5, labelY: 510 },
  { id: '7', x: 320, y: 470, width: 25, height: 80, labelX: 332.5, labelY: 510 },
  { id: '8', x: 395, y: 470, width: 25, height: 80, labelX: 407.5, labelY: 510 },
];

interface VisaoGeralMapProps {
  onSelectShelf: (shelf: string) => void;
  selectedShelf?: string;
}

const VisaoGeralMap: React.FC<VisaoGeralMapProps> = ({ onSelectShelf, selectedShelf }) => {
  return (
    <svg viewBox="0 0 465 570" className="max-w-full h-auto bg-white rounded-lg border border-gray-200">
      {SHELF_DATA_54.map((shelf) => (
        <g key={shelf.id} onClick={() => onSelectShelf(shelf.id)} className="cursor-pointer group">
          <rect
            x={shelf.x}
            y={shelf.y}
            width={shelf.width}
            height={shelf.height}
            fill={selectedShelf === shelf.id ? '#EF4444' : '#F3F4F6'}
            stroke="#6B7280"
            strokeWidth="2"
            className="group-hover:stroke-blue-500 transition-all duration-150"
            rx="2"
          />
          <text
            x={shelf.labelX}
            y={shelf.labelY}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={shelf.height > 50 ? "14" : "12"}
            fontWeight="bold"
            fill={selectedShelf === shelf.id ? 'white' : 'black'}
            pointerEvents="none"
          >
            {shelf.id}
          </text>
        </g>
      ))}
    </svg>
  );
};

export default VisaoGeralMap;
