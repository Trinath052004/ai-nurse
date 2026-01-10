import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export const api = axios.create({
  baseURL: API_URL,
});

export const getPatients = () => api.get('/patients/');
export const getMedications = () => api.get('/prescriptions/medications/');
export const getPrescriptions = () => api.get('/prescriptions/');
