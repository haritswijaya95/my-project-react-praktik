import React, { useState } from 'react'; 
import './index.css'; // Kita asumsikan styling ada di index.css atau App.css

import RegistrationForm from './components/RegistrationForm'; 
import DataList from './components/DataList'; 
import './App.css'; 


function App() {
  // State ini akan kita gunakan sebagai "kunci refresh"
  const [refreshList, setRefreshList] = useState(0); 

  // Fungsi yang dipanggil oleh RegistrationForm setelah sukses submit
  const handleDataSubmitted = () => {
    // Dengan mengubah state, kita memaksa DataList untuk mengambil data baru
    setRefreshList(prevKey => prevKey + 1); 
  };

  return (
    <div className="main-container">
      
      <h1>Form Input ke API Dummy (React)</h1>
      <p>Data yang dikirim akan tersimpan di Local Storage dan langsung ditampilkan di bawah.</p>

      {/* --- Bagian Formulir --- */}
      <div className="form-section">
          <h3>✍️ Kirim Data Baru</h3>
          {/* Kirim fungsi callback ke RegistrationForm */}
          <RegistrationForm onDataSubmitted={handleDataSubmitted} /> 
      </div>
      
      <hr /> 

      {/* --- Bagian Daftar Data --- */}
      <div className="data-section">
          <h3>📋 Daftar Data Tersimpan</h3>
          {/* Kirim state sebagai key untuk memicu refresh DataList */}
          <DataList refreshKey={refreshList} /> 
      </div>
      
    </div>
  );
}

export default App;