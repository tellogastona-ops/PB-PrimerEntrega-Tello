import fs from 'fs/promises';
import path from 'path';

const filePath = path.resolve('src/data/products.json');

export class ProductManager {
    async getProducts() {
        try {
            const data = await fs.readFile(filePath, 'utf-8');
            return JSON.parse(data);
        } catch { return []; }
    }

    async getProductById(id) {
        const products = await this.getProducts();
        return products.find(p => p.id === id) || null;
    }

    async addProduct(productData) {
        const products = await this.getProducts();
        const newProduct = {
            id: Date.now().toString(),
            status: true,
            thumbnails: [],
            ...productData
        };
        products.push(newProduct);
        await fs.writeFile(filePath, JSON.stringify(products, null, 2));
        return newProduct;
    }

    async updateProduct(id, updateFields) {
        const products = await this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return null;

        const { id: _, ...cleanFields } = updateFields; 
        products[index] = { ...products[index], ...cleanFields };
        await fs.writeFile(filePath, JSON.stringify(products, null, 2));
        return products[index];
    }

    async deleteProduct(id) {
        const products = await this.getProducts();
        const index = products.findIndex(p => p.id === id);
        if (index === -1) return false;

        products.splice(index, 1);
        await fs.writeFile(filePath, JSON.stringify(products, null, 2));
        return true;
    }
}