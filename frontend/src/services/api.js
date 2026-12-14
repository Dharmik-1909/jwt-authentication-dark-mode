import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:5000/api/auth' });
export const errorText = (e) => e.response?.data?.message || 'Cannot reach the server. Check that the backend is running.';
export default api;
