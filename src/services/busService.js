import axios from 'axios';

const API_URL = 'http://localhost:8080/api/buses';

// Get all buses
export const getAllBuses = () => {
    return axios.get(API_URL);
};

// Add bus
export const addBus = (bus) => {
    return axios.post(API_URL, bus);
};

// Update bus
export const updateBus = (id, bus) => {
    return axios.put(`${API_URL}/${id}`, bus);
};

// Delete bus
export const deleteBus = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

// Get bus by ID
export const getBusById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};