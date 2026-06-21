import axios from 'axios';
const PRODUCT_SERVICE_URL = process.env.PRODUCT_SERVICE_URL;
export async function getProduct(productId) {
    try {
        const response = await axios.get(`${PRODUCT_SERVICE_URL}/products/${productId}`);
        return response.data;
    }
    catch (err) {
        if (err.response?.status === 404) {
            return null;
        }
        throw new Error(`Failed to reach Product Service: ${err.message}`);
    }
}
//# sourceMappingURL=productClient.js.map