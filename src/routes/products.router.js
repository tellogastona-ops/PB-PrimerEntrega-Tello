import { Router } from 'express';
import { ProductManager } from '../managers/ProductManager.js';

const router = Router();
const productManager = new ProductManager();

router.get('/', async (req, res) => {
    res.json(await productManager.getProducts());
});

router.get('/:pid', async (req, res) => {
    const product = await productManager.getProductById(req.params.pid);
    product ? res.json(product) : res.status(404).json({ error: 'Producto no encontrado' });
});

router.post('/', async (req, res) => {
    const { title, description, code, price, stock, category } = req.body;
    if (!title || !description || !code || !price || stock === undefined || !category) {
        return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    
    const newProduct = await productManager.addProduct(req.body);
    
    // Emitir la lista actualizada a todos los clientes conectados
    const updatedProducts = await productManager.getProducts();
    const io = req.app.get('socketio');
    io.emit('updateProducts', updatedProducts);

    res.status(201).json(newProduct);
});

router.put('/:pid', async (req, res) => {
    const updated = await productManager.updateProduct(req.params.pid, req.body);
    updated ? res.json(updated) : res.status(404).json({ error: 'Producto no encontrado' });
});

router.delete('/:pid', async (req, res) => {
    const deleted = await productManager.deleteProduct(req.params.pid);
    
    if (deleted) {
        // Emitir la lista actualizada tras eliminar
        const updatedProducts = await productManager.getProducts();
        const io = req.app.get('socketio');
        io.emit('updateProducts', updatedProducts);
        
        res.json({ status: 'success', message: 'Producto eliminado' });
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

export default router;