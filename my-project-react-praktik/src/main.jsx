import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Mengimpor komponen utama
import './index.css'; // Mengimpor styling global

// Kode eksekusi (merender aplikasi)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);