
export function bindEvents(dom, actions) {

  dom.form.addEventListener('submit', (e) => {
    e.preventDefault();
    const values = {
      name: dom.nameInput.value,
      price: dom.priceInput.value,
      quantity: dom.quantityInput.value,
      category: dom.categoryInput.value,
    };
    const added = actions.addProduct(values);
    if (added) {
      dom.form.reset();
      dom.nameInput.focus();
    }
  });

  
  dom.tableBody.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;

    if (action === 'edit') {
      actions.startEdit(id);
    } else if (action === 'delete') {
      actions.deleteProduct(id);
    } else if (action === 'cancel') {
      actions.cancelEdit();
    } else if (action === 'save') {
      const row = btn.closest('tr');
      const values = {
        name: row.querySelector('[data-field="name"]').value,
        price: row.querySelector('[data-field="price"]').value,
        quantity: row.querySelector('[data-field="quantity"]').value,
        category: row.querySelector('[data-field="category"]').value,
      };
      actions.updateProduct(id, values);
    }
  });

  
  dom.tableBody.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const row = e.target.closest('tr.editing-row');
      if (row) actions.cancelEdit();
    }
    if (e.key === 'Enter' && e.target.matches('.edit-input')) {
      e.preventDefault();
      const row = e.target.closest('tr');
      row.querySelector('[data-action="save"]')?.click();
    }
  });

 
  let searchDebounceHandle;
  dom.searchInput.addEventListener('input', (e) => {
    clearTimeout(searchDebounceHandle);
    const value = e.target.value;
    searchDebounceHandle = setTimeout(() => actions.setSearch(value), 120);
  });

  dom.categoryFilterSelect.addEventListener('change', (e) => {
    actions.setCategoryFilter(e.target.value);
  });

  
  dom.clearAllBtn.addEventListener('click', () => {
    actions.clearAll();
  });
}
