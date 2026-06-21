import axios from 'axios';
const USER_SERVICE_URL = process.env.USER_SERVICE_URL;
export async function getUser(userId) {
    try {
        const response = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
        return response.data;
    }
    catch (err) {
        if (err.response?.status === 404) {
            return null;
        }
        // any other failure (service down, network error, timeout) - rethrow
        throw new Error(`Failed to reach User Service: ${err.message}`);
    }
}
//# sourceMappingURL=userClient.js.map