import React, { useState, useEffect } from 'react';
import { getRegistrations } from '../utils/LocalStorageService';

// Menerima prop 'refreshKey' yang akan memicu useEffect
function DataList({ refreshKey }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = () => {
      setLoading(true);
      
      // Simulasi delay jaringan 1 detik
      setTimeout(() => { 
        const registrations = getRegistrations();
        setData(registrations);
        setLoading(false); 
      }, 1000);
    };

    fetchData();
  // useEffect akan dijalankan setiap kali 'refreshKey' berubah
  }, [refreshKey]); 

  if (loading) {
    return <p className="loading-state">⏳ Memuat data...</p>;
  }

  if (data.length === 0) {
    return (
      <p className="empty-state">
        Belum ada data pendaftar. Silakan isi formulir di atas!
      </p>
    );
  }

  return (
    <div className="data-list-container">
      {data.map((item) => (
        <div key={item.id} className="data-item">
          <h4>{item.name}</h4>
          <p>Email: {item.email}</p>
          <p className="timestamp">Daftar pada: {item.registered_at}</p>
        </div>
      ))}
    </div>
  );
}

export default DataList;