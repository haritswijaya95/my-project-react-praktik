// src/utils/localStorageService.js

// Kunci unik untuk menyimpan data di LocalStorage
const STORAGE_KEY = 'registrations';

export const getRegistrations = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  try {
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error parsing registrations from localStorage", e);
    return [];
  }
};

export const saveRegistrations = (registrations) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));
};