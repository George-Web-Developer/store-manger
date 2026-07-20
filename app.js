
import { createProduct, validateProduct } from './model.js';
import { loadProducts, saveProducts, clearProducts } from './storage.js';
import { getSeedProducts } from './seed.js';
import {
  renderTable,
  renderFieldErrors,
  renderCategoryOptions,
  announce,
} from './render.js';
import { bindEvents } from './events.js';

const state = {
  products: [],
  editingId: null,
  search: '',
  categoryFilter: '',
};

const dom = {
  form: document.getElementById('product-form'),
  nameInput: document.getElementById('name'),
  priceInput: document.getElementById('price'),
  quantityInput: document.getElementById('quantity'),
  categoryInput: document.getElementById('category'),
  categoryDatalist: document.getElementById('category-list'),
  tableBody: document.getElementById('product-table-body'),
  emptyState: document.getElementById('empty-state'),
  searchInput: document.getElementById('search'),
  categoryFilterSelect: document.getElementById('category-filter'),
  clearAllBtn: document.getElementById('clear-all-btn'),
  liveRegion: document.getElementById('live-region'),
};

function persist() {
  saveProducts(state.products);
}

function getCategories() {
  return [...new Set(state.products.map((p) => p.category))].sort((a, b) => a.localeCompare(b));
}

function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();
  return state.products.filter((p) => {
    const matchesTerm =
      !term || p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term);
    const matchesCategory = !state.categoryFilter || p.category === state.categoryFilter;
    return matchesTerm && matchesCategory;
  });
}

function render() {
  const filtered = getFilteredProducts();
  renderTable(dom.tableBody, filtered, state.editingId, dom.emptyState);
  renderCategoryOptions(dom.categoryFilterSelect, getCategories(), state.categoryFilter);
  dom.categoryDatalist.innerHTML = getCategories()
    .map((c) => `<option value="${c}"></option>`)
    .join('');
}


function addProduct(formValues) {
  const { valid, errors } = validateProduct(formValues);
  renderFieldErrors(dom.form, errors);
  if (!valid) {
    announce(dom.liveRegion, 'Could not add product. Please fix the highlighted fields.');
    return false;
  }
  const product = createProduct(formValues);
  state.products.push(product);
  persist();
  render();
  announce(dom.liveRegion, `${product.name} added.`);
  return true;
}

function updateProduct(id, values) {
  const { valid, errors } = validateProduct(values);
  if (!valid) {
    const message = Object.values(errors)[0] || 'Could not save changes.';
    announce(dom.liveRegion, message);
    window.alert(message); // inline row has no error slots, so surface it directly
    return false;
  }
  const idx = state.products.findIndex((p) => p.id === id);
  if (idx === -1) return false;

  state.products[idx] = {
    ...state.products[idx],
    name: values.name.trim(),
    price: Number(values.price),
    quantity: Number(values.quantity),
    category: values.category && values.category.trim() ? values.category.trim() : 'Uncategorized',
  };
  state.editingId = null;
  persist();
  render();
  announce(dom.liveRegion, 'Product updated.');
  return true;
}

function deleteProduct(id) {
  const product = state.products.find((p) => p.id === id);
  if (!product) return;
  if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
  state.products = state.products.filter((p) => p.id !== id);
  if (state.editingId === id) state.editingId = null;
  persist();
  render();
  announce(dom.liveRegion, `${product.name} deleted.`);
}

function clearAll() {
  if (!state.products.length) return;
  if (!window.confirm('Clear all products? This cannot be undone.')) return;
  state.products = [];
  state.editingId = null;
  clearProducts();
  render();
  announce(dom.liveRegion, 'All products cleared.');
}

function startEdit(id) {
  state.editingId = id;
  render();
  const input = dom.tableBody.querySelector(`#edit-name-${CSS.escape(id)}`);
  if (input) {
    input.focus();
    input.select();
  }
}

function cancelEdit() {
  state.editingId = null;
  render();
}

function setSearch(value) {
  state.search = value;
  render();
}

function setCategoryFilter(value) {
  state.categoryFilter = value;
  render();
}


function init() {
  const stored = loadProducts();
  if (stored && stored.length) {
    state.products = stored;
  } else {
    state.products = getSeedProducts();
    persist();
  }

  render();

  bindEvents(dom, {
    addProduct,
    updateProduct,
    deleteProduct,
    clearAll,
    startEdit,
    cancelEdit,
    setSearch,
    setCategoryFilter,
  });
}

document.addEventListener('DOMContentLoaded', init);
