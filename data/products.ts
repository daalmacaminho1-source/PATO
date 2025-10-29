export interface Product {
  id: string;
  name: string;
  barcode: string;
  location: string;
  internalCode: string;
  reference: string;
  brand: string;
  quantity: number;
  height?: string;
}

// Initial mock data
const products: Product[] = [
  {
    id: '1',
    name: 'Parafuso Sextavado M10',
    barcode: '7891234567890',
    location: 'Prateleira 54 - Bloco 54A',
    internalCode: 'P-S-M10',
    reference: 'REF-001',
    brand: 'CISER',
    quantity: 150,
    height: 'N/A',
  },
  {
    id: '2',
    name: 'Porca M10',
    barcode: '7891234567891',
    location: 'Prateleira 54 - Bloco 54B',
    internalCode: 'P-M10',
    reference: 'REF-002',
    brand: 'CISER',
    quantity: 300,
  },
  {
    id: '3',
    name: 'Arruela Lisa M10',
    barcode: '7891234567892',
    location: 'Prateleira 52 - Bloco 52C',
    internalCode: 'A-L-M10',
    reference: 'REF-003',
    brand: 'CISER',
    quantity: 500,
  },
  {
    id: '4',
    name: 'Chave de Fenda Phillips',
    barcode: '7891234567893',
    location: 'Prateleira 10 - Bloco 10H',
    internalCode: 'F-PH-01',
    reference: 'REF-101',
    brand: 'Tramontina',
    quantity: 25,
    height: 'Prateleira 3',
  },
  {
    id: '5',
    name: 'Martelo Unha 25mm',
    barcode: '7891234567894',
    location: 'Prateleira 1 - Bloco 1J',
    internalCode: 'M-UN-25',
    reference: 'REF-102',
    brand: 'Tramontina',
    quantity: 10,
  },
  {
    id: '6',
    name: 'Trena 5m',
    barcode: '7891234567895',
    location: 'Prateleira 29 - Bloco 29E',
    internalCode: 'T-5M',
    reference: 'REF-201',
    brand: 'Bosch',
    quantity: 18,
  },
];

export const getProducts = () => products;

export const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
        id: new Date().getTime().toString(), // Use timestamp for more unique ID
        ...product
    };
    products.unshift(newProduct); // Add to the beginning of the array
    return newProduct;
};
