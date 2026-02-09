document.addEventListener('DOMContentLoaded', () => {
  // Try to load catalog from DB server; fallback to local catalog
  const localCatalog = [
    { name: "Auriculares inalámbricos", price: 59.99 },
    { name: "Teclado mecánico", price: 89.99 },
    { name: "Mouse ergonómico", price: 39.5 },
    { name: "Monitor 24 pulgadas", price: 149.99 },
    { name: "Disco SSD 1TB", price: 119.0 },
    { name: "Memoria RAM 16GB", price: 74.99 },
    { name: "Webcam HD", price: 49.99 },
    { name: "Altavoz Bluetooth", price: 34.75 },
    { name: "Cargador USB-C 65W", price: 29.99 },
    { name: "Base de refrigeración para laptop", price: 25.0 }
  ];

  let catalog = localCatalog;
  // Fetch from DB server (running on port 4002)
  try {
    const resp = await fetch('http://localhost:4002/products');
    if (resp.ok) {
      const data = await resp.json();
      if (Array.isArray(data) && data.length > 0) catalog = data.map(p => ({ name: p.name, price: Number(p.price) }));
    }
  } catch (err) {
    // ignore — will use local catalog
  }

  const inputsDiv = document.getElementById('inputs');
  const addBtn = document.getElementById('addBtn');
  const form = document.getElementById('productsForm');
  const resultEl = document.getElementById('result');

  let rowCount = 0;

  // create datalist for suggestions
  const dl = document.createElement('datalist');
  dl.id = 'productsList';
  catalog.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.name;
    dl.appendChild(opt);
  });
  document.body.appendChild(dl);

  function addRow(name = '', price = '') {
    rowCount += 1;
    const idx = rowCount;
    const wrapper = document.createElement('div');
    wrapper.className = 'product-row';
    wrapper.style.marginBottom = '6px';
    wrapper.innerHTML = `
      <label>Producto ${idx} <input type="text" name="name${idx}" list="productsList" placeholder="Nombre del producto ${idx}" value="${name}" required></label>
      <label>Precio <input type="number" step="0.01" name="price${idx}" placeholder="0.00" value="${price}" readonly></label>
    `;
    // update price when name changes
    const nameInput = wrapper.querySelector(`input[name="name${idx}"]`);
    const priceInput = wrapper.querySelector(`input[name="price${idx}"]`);
    nameInput.addEventListener('input', () => {
      const val = nameInput.value.trim().toLowerCase();
      const found = catalog.find(p => p.name.toLowerCase() === val);
      if (found) {
        priceInput.value = found.price.toFixed(2);
      } else {
        priceInput.value = '';
      }
    });

    inputsDiv.appendChild(wrapper);
  }

  // initial five rows
  for (let i = 0; i < 5; i++) addRow();

  addBtn.addEventListener('click', () => addRow());

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const products = [];
    const fd = new FormData(form);
    for (let i = 1; i <= rowCount; i++) {
      const n = fd.get('name' + i);
      const p = fd.get('price' + i);
      if (n && p) products.push({ name: n, price: Number(p) });
    }

    try {
      const res = await fetch('/products/total', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products })
      });
      const data = await res.json();
      if (res.ok) {
        const total = Number(data.total) || 0;
        resultEl.textContent = `Total: ${total.toFixed(2)}`;
        resultEl.style.color = '';
      } else {
        resultEl.textContent = `Error: ${data.message}`;
        resultEl.style.color = 'crimson';
      }
    } catch (err) {
      resultEl.textContent = 'Error en la solicitud: ' + err.message;
    }
  });
});
