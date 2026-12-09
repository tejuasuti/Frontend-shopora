
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import App from './App.jsx';
import './index.css';

// Localhost for development, Render for production
const API_BASE = import.meta.env.DEV
  ? ''
  : 'https://shopora-backend-tb4k.onrender.com';

axios.defaults.baseURL = API_BASE;

const nativeFetch = window.fetch.bind(window);

window.fetch = (input, init) => {
  if (
    API_BASE &&
    typeof input === 'string' &&
    (input.startsWith('/api/') || input.startsWith('/uploads/'))
  ) {
    return nativeFetch(`${API_BASE}${input}`, init);
  }

  return nativeFetch(input, init);
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
