import axios from 'axios';

const API_URL = 'http://localhost:3001/api/clients';

const apiClient = axios.create({
  baseURL: API_URL,
});

export const getAllClients = () => {
  return apiClient.get('/');
};

export const updateClient = (id, clientData) => {
  return apiClient.put(`/${id}`, clientData);
};

export const deleteClient = (id) => {
  return apiClient.delete(`/${id}`);
};

export const createClient = (clientData) => {
    return apiClient.post('/', clientData);
};