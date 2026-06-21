import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import { orderRoutes } from './routes/orderRoutes.js';


const app = express();
const PORT = process.env.PORT || 3003;

app.use(express.json());
app.use('/orders', orderRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'order-service' }));

app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Order Service API' });
});

app.listen(PORT, () => {
    console.log(`Order Service running on port ${PORT}`);
});