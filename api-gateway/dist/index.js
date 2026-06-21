import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
function requireEnv(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}
const PORT = process.env.PORT || 3000;
const USER_SERVICE_URL = requireEnv('USER_SERVICE_URL');
const PRODUCT_SERVICE_URL = requireEnv('PRODUCT_SERVICE_URL');
const ORDER_SERVICE_URL = requireEnv('ORDER_SERVICE_URL');
const app = express();
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'api-gateway' }));
app.use('/api/v1/users', createProxyMiddleware({
    target: USER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/users${path}`,
}));
app.use('/api/v1/products', createProxyMiddleware({
    target: PRODUCT_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/products${path}`,
}));
app.use('/api/v1/orders', createProxyMiddleware({
    target: ORDER_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: (path) => `/orders${path}`,
}));
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the API Gateway' });
});
app.listen(PORT, () => {
    console.log(`API Gateway running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map