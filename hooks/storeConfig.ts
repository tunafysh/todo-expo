export type StoreBackend = 'redux' | 'zustand';

export const getStoreBackend = (): StoreBackend => {
  const envBackend = process.env.EXPO_PUBLIC_STORE_BACKEND;
  
  if (envBackend === 'zustand' || envBackend === 'redux') {
    return envBackend;
  }
  
  // Default to redux if not set or invalid
  console.warn(`Invalid EXPO_PUBLIC_STORE_BACKEND: "${envBackend}". Defaulting to "redux".`);
  return 'redux';
};
