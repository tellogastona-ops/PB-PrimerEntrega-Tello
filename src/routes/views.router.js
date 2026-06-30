import { Router } from 'express';
import { ProductManager } from '../managers/ProductManager.js';

const router = Router();
const productManager = new ProductManager();

// Ruta para la vista estática (Home)
router.get('/', async (req, res) => {
    try {
        const products = await productManager.getProducts();
        res.render('home', { products });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Ruta para la vista en tiempo real (Websockets)
router.get('/realtimeproducts', async (req, res) => {
    try {
        // Traemos los productos existentes para el primer renderizado en el servidor
        const products = await productManager.getProducts();
        res.render('realTimeProducts', { products });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;