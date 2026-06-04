import React, { createContext, useState, useEffect } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [globalData, setGlobalData] = useState(() => {
    const savedData = localStorage.getItem('ennio_data');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('ennio_data', JSON.stringify(globalData));
  }, [globalData]);

  const addHistory = (newData) => {
    setGlobalData((prev) => [...prev, newData]);
  };

  const clearHistory = () => {
    setGlobalData([]);
    localStorage.removeItem('ennio_data');
  };

  const deleteSelected = (indices) => {
    setGlobalData((prev) => prev.filter((_, i) => !indices.includes(i)));
  };

  return (
    <DataContext.Provider value={{ globalData, addHistory, clearHistory, deleteSelected }}>
      {children}
    </DataContext.Provider>
  );
};