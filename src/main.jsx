
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import App from './App.jsx';
import './index.css';

axios.defaults.headers.common["X-Shopora-Request"] = "1";

const nativeFetch = window.fetch.bind(window);
window.fetch = async (input, init) => {
  if (typeof input !== "string" || !input.startsWith("/api/")) return nativeFetch(input, init);
  const headers = new Headers(init?.headers);
  headers.set("X-Shopora-Request", "1");
  const response = await nativeFetch(input, { ...init, headers });
  if (response.status === 401 && !input.startsWith("/api/auth/")) {
    window.dispatchEvent(new Event("shopora-session-expired"));
  }
  return response;
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
