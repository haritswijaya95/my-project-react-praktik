import React, { useState } from 'react';
import { getRegistrations, saveRegistrations } from '../utils/LocalStorageService';

// Terima fungsi callback untuk me-refresh DataList setelah submit
function RegistrationForm({ onDataSubmitted }) { 
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      setMessage('Nama dan Email wajib diisi!');
      return;
    }

    const newRegistration = {
      id: Date.now(), // ID unik
      name: name,
      email: email,
      registered_at: new Date().toLocaleString(),
    };

    // Proses penyimpanan data
    const existingRegistrations = getRegistrations();
    const updatedRegistrations = [newRegistration, ...existingRegistrations];
    saveRegistrations(updatedRegistrations);

    // Reset formulir dan panggil callback untuk refresh DataList
    setName('');
    setEmail('');
    setMessage(`Pendaftaran untuk ${name} berhasil!`);
    
    // Memberi tahu komponen App bahwa ada data baru
    onDataSubmitted(); 
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div>
        <label>Nama Lengkap:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit">Kirim ke API Dummy</button>
      {message && <p className={message.includes('berhasil') ? 'success-msg' : 'error-msg'}>{message}</p>}
    </form>
  );
}

export default RegistrationForm;