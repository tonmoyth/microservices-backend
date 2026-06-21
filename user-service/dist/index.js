import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import userRoutes from './modules/routes/userRoutes.js';
const app = express();
const PORT = process.env.PORT || 3001;
app.use(express.json());
app.use('/users', userRoutes);
app.get('/health', (req, res) => res.json({ status: 'ok', service: 'user-service' }));
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the User Service API' });
});
app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
    console.log("http://localhost:" + PORT);
});
//# sourceMappingURL=index.js.map