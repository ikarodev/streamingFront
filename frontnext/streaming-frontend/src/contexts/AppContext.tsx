'use client';
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface Notification {
  status: boolean;
  message: string;
}

interface AppState {
  notification: Notification;
  setNotification: (notification: Notification) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notification, setNotification] = useState<Notification>({ status: true, message: '' });

  return (
    <AppContext.Provider value={{ notification, setNotification }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppState => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
