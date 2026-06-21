import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import productRoutes from './routes/productRoutes.js';
const app = express();
const PORT = process.env.PORT || 3002;
app.use(express.json());
app.use('/products', productRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'product-service' }));
app.listen(PORT, () => {
    console.log(`Product Service running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map