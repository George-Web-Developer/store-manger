
import { SHOW_CURRENCY_CODE, CURRENCY_CODE, LOCALE } from './config.js';


export function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = String(str);
  return div.innerHTML;
}

const amountFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});


export function formatCurrency(num) {
  const formatted = amountFormatter.format(Number(num));
  return SHOW_CURRENCY_CODE && CURRENCY_CODE ? `${CURRENCY_CODE} ${formatted}` : formatted;
}


export function renderCategoryOptions(selectEl, categories, selectedValue) {
  const previousFocus = document.activeElement === selectEl;
  const optionsHtml = [
    `<option value="">All categories</option>`,
    ...categories.map(
      (c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`
    ),
  ].join('');
  selectEl.innerHTML = optionsHtml;
  selectEl.value = selectedValue || '';
  if (previousFocus) selectEl.focus();
}

function stockClass(quantity) {
  if (quantity === 0) return 'stock-out';
  if (quantity <= 5) return 'stock-low';
  return '';
}


function renderProductRow(product, isEditing) {
  const subtotal = formatCurrency(product.price * product.quantity);

  if (isEditing) {
    return `
      <tr data-id="${product.id}" class="editing-row">
        <td data-label="Name">
          <label class="sr-only" for="edit-name-${product.id}">Name for ${escapeHtml(product.name)}</label>
          <input type="text" id="edit-name-${product.id}" class="edit-input" data-field="name" value="${escapeHtml(product.name)}" maxlength="80" />
        </td>
        <td data-label="Category">
          <label class="sr-only" for="edit-category-${product.id}">Category for ${escapeHtml(product.name)}</label>
          <input type="text" id="edit-category-${product.id}" class="edit-input" data-field="category" value="${escapeHtml(product.category)}" list="category-list" />
        </td>
        <td data-label="Price" class="numeric">
          <label class="sr-only" for="edit-price-${product.id}">Price for ${escapeHtml(product.name)}</label>
          <input type="number" id="edit-price-${product.id}" class="edit-input" data-field="price" min="0" step="0.01" inputmode="decimal" value="${product.price}" />
        </td>
        <td data-label="Quantity" class="numeric">
          <label class="sr-only" for="edit-quantity-${product.id}">Quantity for ${escapeHtml(product.name)}</label>
          <input type="number" id="edit-quantity-${product.id}" class="edit-input" data-field="quantity" min="0" step="1" inputmode="numeric" value="${product.quantity}" />
        </td>
        <td data-label="Subtotal" class="numeric mono">${subtotal}</td>
        <td data-label="Actions" class="actions">
          <button type="button" class="btn btn-primary btn-sm" data-action="save" data-id="${product.id}">Save</button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="cancel" data-id="${product.id}">Cancel</button>
        </td>
      </tr>`;
  }

  return `
    <tr data-id="${product.id}">
      <td data-label="Name">${escapeHtml(product.name)}</td>
      <td data-label="Category"><span class="tag">${escapeHtml(product.category)}</span></td>
      <td data-label="Price" class="numeric mono">${formatCurrency(product.price)}</td>
      <td data-label="Quantity" class="numeric mono ${stockClass(product.quantity)}">${product.quantity}</td>
      <td data-label="Subtotal" class="numeric mono">${subtotal}</td>
      <td data-label="Actions" class="actions">
        <button type="button" class="btn btn-ghost btn-sm" data-action="edit" data-id="${product.id}" aria-label="Edit ${escapeHtml(product.name)}">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" data-action="delete" data-id="${product.id}" aria-label="Delete ${escapeHtml(product.name)}">Delete</button>
      </td>
    </tr>`;
}


export function renderTable(tbodyEl, products, editingId, emptyStateEl) {
  if (!products.length) {
    tbodyEl.innerHTML = '';
    emptyStateEl.hidden = false;
    return;
  }
  emptyStateEl.hidden = true;
  tbodyEl.innerHTML = products.map((p) => renderProductRow(p, p.id === editingId)).join('');
}


export function renderFieldErrors(formEl, errors) {
  ['name', 'price', 'quantity'].forEach((field) => {
    const errorEl = formEl.querySelector(`#error-${field}`);
    const inputEl = formEl.querySelector(`#${field}`);
    if (!errorEl || !inputEl) return;
    if (errors[field]) {
      errorEl.textContent = errors[field];
      inputEl.setAttribute('aria-invalid', 'true');
    } else {
      errorEl.textContent = '';
      inputEl.removeAttribute('aria-invalid');
    }
  });
}


export function announce(liveRegionEl, message) {
  liveRegionEl.textContent = '';
  
  void liveRegionEl.offsetWidth; 
  liveRegionEl.textContent = message;
}
