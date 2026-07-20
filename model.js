
let idCounter = 0;


export function generateId() {
  idCounter += 1;
  return `p_${Date.now().toString(36)}_${idCounter}_${Math.random().toString(36).slice(2, 7)}`;
}


export function createProduct({ name, price, quantity, category }) {
  return {
    id: generateId(),
    name: name.trim(),
    price: Number(price),
    quantity: Number(quantity),
    category: category && category.trim() ? category.trim() : 'Uncategorized',
    createdAt: new Date().toISOString(),
  };
}


export function validateProduct({ name, price, quantity }) {
  const errors = {};

  if (!name || !name.trim()) {
    errors.name = 'Product name is required.';
  } else if (name.trim().length > 80) {
    errors.name = 'Product name must be 80 characters or fewer.';
  }

  const priceNum = Number(price);
  if (price === '' || price === null || price === undefined || Number.isNaN(priceNum)) {
    errors.price = 'Price must be a number.';
  } else if (priceNum < 0) {
    errors.price = 'Price cannot be negative.';
  } else if (priceNum > 1_000_000) {
    errors.price = 'Price seems too large. Double-check it.';
  }

  const qtyNum = Number(quantity);
  if (quantity === '' || quantity === null || quantity === undefined || Number.isNaN(qtyNum)) {
    errors.quantity = 'Quantity must be a number.';
  } else if (qtyNum < 0) {
    errors.quantity = 'Quantity cannot be negative.';
  } else if (!Number.isInteger(qtyNum)) {
    errors.quantity = 'Quantity must be a whole number.';
  }

  return { valid: Object.keys(errors).length === 0, errors };
}


export function computeSummary(products) {
  const productCount = products.length;
  const totalUnits = products.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = products.reduce((sum, p) => sum + p.quantity * p.price, 0);
  return { productCount, totalUnits, totalValue };
}
