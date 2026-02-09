document.addEventListener('DOMContentLoaded', () => {
  const inputsDiv = document.getElementById('inputs');
  for (let i = 1; i <= 5; i++) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <label>Producto ${i} <input type="text" name="name${i}" placeholder="Nombre del producto ${i}" required></label>
      <label>Precio <input type="number" step="0.01" name="price${i}" placeholder="0.00" required></label>
    `;
    inputsDiv.appendChild(wrapper);
  }

  const form = document.getElementById('productsForm');
  const resultEl = document.getElementById('result');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const products = [];
    const fd = new FormData(form);
    for (let i = 1; i <= 5; i++) {
      products.push({ name: fd.get('name' + i), price: Number(fd.get('price' + i)) });
    }

    try {
      const res = await fetch('/products/total', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ products })
      });
      const data = await res.json();
      if (res.ok) {
        // Ensure display with two decimals and nicer format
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
