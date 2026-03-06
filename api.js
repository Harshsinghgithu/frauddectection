import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000'; // Backend runs on port 8000

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axios.post(`${API_BASE_URL}/upload/transaction`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getTransactions = () => {
  return axios.get(`${API_BASE_URL}/transactions`);
};

export const getFraudSummary = () => {
  return axios.get(`${API_BASE_URL}/fraud-summary`);
};