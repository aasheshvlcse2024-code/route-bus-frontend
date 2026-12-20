import axios from 'axios';

const API_URL = 'http://localhost:8080/api/routes';

export const getAllRoutes = () => {
    return axios.get(API_URL);
};

export const addRoute = (route) => {
    return axios.post(API_URL, route);
};

export const updateRoute = (id, route) => {
    return axios.put(`${API_URL}/${id}`, route);
};

export const deleteRoute = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

export const getRouteById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};