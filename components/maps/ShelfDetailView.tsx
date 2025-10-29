import React from 'react';

interface Block {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  labelX: number;
  labelY: number;
}

const BLOCK_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

// Layout for the 10 blocks as per the image
const BLOCK_LAYOUT: Omit<Block, 'id'>[] = [
  // Bottom row
  { x: 30, y: 350, width: 180, height: 70, labelX: 120, labelY: 385 }, // A
  { x: 240, y: 350, width: 180, height: 70, labelX: 330, labelY: 385 }, // B
  // 2nd row
  { x: 30, y: 260, width: 180, height: 70, labelX: 120, labelY: 295 }, // C
  { x: 240, y: 260, width: 180, height: 70, labelX: 330, labelY: 295 }, // D
  // 3rd row
  { x: 30, y: 170, width: 180, height: 70, labelX: 120, labelY: 205 }, // E
  { x: 240, y: 170, width: 180, height: 70, labelX: 330, labelY: 205 }, // F
  // 4th row
  { x: 30, y: 80, width: 180, height: 70, labelX: 120, labelY: 115 }, // G
  { x: 240, y: 80, width: 180, height: 70, labelX: 330, labelY: 115 }, // H
  // Top row
  { x: 30, y: 10, width: 180, height: 50, labelX: 120, labelY: 35 }, // I
  { x: 240, y: 10, width: 180, height: 50, labelX: 330, labelY: 35 }, // J
];

const getBlockData = (shelfNumber: string): Block[] => {
    return BLOCK_LAYOUT.map((layout, index) => ({
        ...layout,
        id: `${shelfNumber}${BLOCK_LETTERS[index]}`,
    }));
};

interface ShelfDetailViewProps {
  shelfNumber: string;
  onSelectBlock?: (blockId: string) => void;
  highlightedBlock?: string;
}

const ShelfDetailView: React.FC<ShelfDetailViewProps> = ({ shelfNumber, onSelectBlock, highlightedBlock }) => {
  const [selectedBlock, setSelectedBlock] = React.useState<string | null>(highlightedBlock || null);
  const blockData = getBlockData(shelfNumber);

  const handleBlockClick = (blockId: string) => {
    if (onSelectBlock) { // Only interactive if onSelectBlock is provided
      setSelectedBlock(blockId);
      setTimeout(() => {
          onSelectBlock(blockId);
      }, 200);
    }
  };

  return (
    <div className="w-full flex justify-center items-center p-4">
      <svg viewBox="0 0 450 450" className="max-w-md w-full h-auto bg-white rounded-lg">
        {/* Shelf structure */}
        <path d="M 10 430 L 10 10 L 440 10 L 440 430" stroke="black" strokeWidth="4" fill="none" />
        <line x1="10" y1="340" x2="440" y2="340" stroke="black" strokeWidth="3" />
        <line x1="10" y1="250" x2="440" y2="250" stroke="black" strokeWidth="3" />
        <line x1="10" y1="160" x2="440" y2="160" stroke="black" strokeWidth="3" />
        <line x1="10" y1="70" x2="440" y2="70" stroke="black" strokeWidth="3" />
        <line x1="225" y1="10" x2="225" y2="430" stroke="black" strokeWidth="3" />
        <path d="M 10 430 L 10 445 L 30 445 L 30 430" stroke="black" strokeWidth="4" fill="#D1D5DB" />
        <path d="M 440 430 L 440 445 L 420 445 L 420 430" stroke="black" strokeWidth="4" fill="#D1D5DB" />

        {blockData.map((block) => (
          <g key={block.id} onClick={() => handleBlockClick(block.id)} className={onSelectBlock ? "cursor-pointer group" : ""}>
             <rect
                x={block.x - 2}
                y={block.y - 2}
                width={block.width + 4}
                height={block.height + 4}
                fill={selectedBlock === block.id ? '#EF4444' : 'transparent'}
                className={onSelectBlock ? "group-hover:fill-red-200/50 transition-all duration-150" : ""}
                rx="4"
             />
            <text
              x={block.labelX}
              y={block.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="20"
              fontWeight="bold"
              fill={selectedBlock === block.id ? 'white' : 'black'}
              pointerEvents="none"
            >
              {block.id}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default ShelfDetailView;