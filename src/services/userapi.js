import axios from 'axios';

// If running locally (localhost), use 8080. Otherwise, use AWS URL.
const API_URL =
  window.location.hostname === 'localhost'
    ? 'http://localhost:8080'
    : process.env.REACT_APP_API_URL;

const userapi = axios.create({
  baseURL: `${API_URL}/auth`
});

export const createUser = async (endpoint, data) => {
  const response = await userapi.post(endpoint, data);
  return response.data;
};

export const loginUser = async (endpoint, data) => {
  const response = await userapi.post(endpoint, data);
  return response.data;
};

export default userapi;
