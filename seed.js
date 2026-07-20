
import { createProduct } from './model.js';

export function getSeedProducts() {
  return [
    createProduct({ name: 'Espresso Beans 1kg', price: 14.5, quantity: 32, category: 'Beverages' }),
    createProduct({ name: 'Ceramic Mug', price: 8, quantity: 45, category: 'Kitchenware' }),
    createProduct({ name: 'Notebook A5', price: 3.25, quantity: 120, category: 'Stationery' }),
    createProduct({ name: 'Wireless Mouse', price: 19.99, quantity: 15, category: 'Electronics' }),
    createProduct({ name: 'Scented Candle', price: 11, quantity: 0, category: 'Home' }),
  ];
}
