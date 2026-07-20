const STORAGE_KEY = 'storeManager.products.v1';


export function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (err) {
    console.error('Failed to load products from storage:', err);
    return null;
  }
}


export function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return true;
  } catch (err) {
    console.error('Failed to save products to storage:', err);
    return false;
  }
}


export function clearProducts() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (err) {
    console.error('Failed to clear products from storage:', err);
    return false;
  }
}
