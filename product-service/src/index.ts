import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import productRoutes from './routes/productRoutes.js';


const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.json());
app.use('/products', productRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'product-service' }));

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Product Service API' });
});


app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
    console.log(`Health check available at http://localhost:${PORT}/health`);
});