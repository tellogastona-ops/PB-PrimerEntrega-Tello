const socket = io();

const container = document.getElementById('products-container');
const form = document.getElementById('product-form');

// 1. Escuchar actualizaciones del servidor en tiempo real
socket.on('updateProducts', (products) => {
    container.innerHTML = ''; // Limpiamos la pantalla

    if (!products || products.length === 0) {
        container.innerHTML = '<p>No hay productos en stock actualmente.</p>';
        return;
    }

    // Dibujamos cada tarjeta dinámicamente
    products.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <h3>${prod.title}</h3>
            <p>${prod.description}</p>
            <p><strong>Precio:</strong> $${prod.price}</p>
            <p><small>Código: ${prod.code} | Stock: ${prod.stock}</small></p>
            <button class="btn-delete" onclick="deleteProduct('${prod.id}')">Eliminar Producto</button>
        `;
        container.appendChild(div);
    });
});

// 2. Capturar el formulario y enviarlo mediante una petición HTTP POST
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const newProduct = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        price: Number(document.getElementById('price').value),
        code: document.getElementById('code').value,
        stock: Number(document.getElementById('stock').value),
        category: document.getElementById('category').value,
        status: true
    };

    // Mandamos el objeto a la API que ya configuramos con socket.emit
    await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct)
    });

    form.reset(); // Limpia los inputs del formulario
});

// 3. Función global para borrar productos usando DELETE
async function deleteProduct(id) {
    await fetch(`/api/products/${id}`, {
        method: 'DELETE'
    });
}