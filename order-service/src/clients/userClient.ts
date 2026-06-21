import axios from 'axios';

const USER_SERVICE_URL = process.env.USER_SERVICE_URL;

export interface User {
    id: number;
    email: string;
    name: string;
}

export async function getUser(userId: number): Promise<User | null> {
    try {
        const response = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
        return response.data;
    } catch (err: any) {
        if (err.response?.status === 404) {
            return null;
        }
        // any other failure (service down, network error, timeout) - rethrow
        throw new Error(`Failed to reach User Service: ${err.message}`);
    }
}