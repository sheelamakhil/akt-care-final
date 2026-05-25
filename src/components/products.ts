export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Paracetamol 500mg',
    description: 'Effective relief for pain and fever.',
    price: 4.99,
    category: 'Pain Relief',
    image: 'https://via.placeholder.com/150',
  },
  {
    id: '2',
    name: 'Vitamin C Complex',
    description: 'Immune support and antioxidant protection.',
    price: 12.50,
    category: 'Vitamins',
    image: 'https://via.placeholder.com/150',
  },
  {
    id: '3',
    name: 'Digital Thermometer',
    description: 'High precision electronic thermometer.',
    price: 15.00,
    category: 'Devices',
    image: 'https://via.placeholder.com/150',
  },
  {
    id: '4',
    name: 'Hand Sanitizer 500ml',
    description: 'Kills 99.9% of germs, gentle on skin.',
    price: 6.75,
    category: 'Hygiene',
    image: 'https://via.placeholder.com/150',
  },
  {
    id: '5',
    name: 'Blood Pressure Monitor',
    description: 'Accurate home monitoring for heart health.',
    price: 45.00,
    category: 'Devices',
    image: 'https://via.placeholder.com/150',
  },
  {
    id: '6',
    name: 'Omega-3 Fish Oil',
    description: 'Pure heart and brain health support.',
    price: 18.99,
    category: 'Vitamins',
    image: 'https://via.placeholder.com/150',
  },
];
