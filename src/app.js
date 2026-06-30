import express from 'express';
import { engine } from 'express-handlebars';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js'; // Lo crearemos en el siguiente paso

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Rutas API HTTP
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Rutas de Vistas
app.use('/', viewsRouter);

// Levantar el servidor HTTP
const httpServer = app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

// Inicializar Socket.io del lado del servidor
const io = new Server(httpServer);

// Compartir io con los routers express
app.set('socketio', io);

// Configuración del WebSocket
io.on('connection', (socket) => {
    console.log('Nuevo cliente conectado:', socket.id);

    // Aquí podemos escuchar si el cliente envía algo, 
    // aunque resolveremos la creación/eliminación por HTTP e impactaremos aquí.
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});