import axios from "axios";
const API_URL = "http://127.0.0.1:8000";

export const getHealthCheck = async () => {
    try {
        const response = await axios.get(`${API_URL}/`);
        return response.data;
    } catch (error) {
        console.error("Backend connection failed", error);
        return { message: "Offline" };
    }
}

export const getItems = async () => {
    try {
        const response = await axios.get(`${API_URL}/items`);
        return response.data;
    } catch (error) {
        console.error("Failed to fetch items", error);
        return [];
    }
}