import axios from 'axios';

const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL;

export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
}

export async function getProduct(productId: number): Promise<Product | null> {
    try {
        const response = await axios.get(`${PRODUCT_SERVICE_URL}/products/${productId}`);
        return response.data;
    } catch (err: any) {
        if (err.response?.status === 404) {
            return null;
        }
        throw new Error(`Failed to reach Product Service: ${err.message}`);
    }
}