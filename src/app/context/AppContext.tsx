import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';

interface AppContextType {
  username: string;
  setUsername: (name: string) => void;
  hasNewNotifications: boolean;
  setHasNewNotifications: (value: boolean) => void;
  hasNewMessages: boolean;
  setHasNewMessages: (value: boolean) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  uid: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [username, setUsername] = useState("ผู้ใช้งาน");
  const [hasNewNotifications, setHasNewNotifications] = useState(true);
  const [hasNewMessages, setHasNewMessages] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // ✅ ใช้ useMemo เพื่อให้ UID ถูกสร้างแค่ครั้งเดียวตอนเปิดแอป 
  // ป้องกัน ID เปลี่ยนไปมาเวลา State อื่นอัปเดต
  const uid = useMemo(() => {
    return "SV" + Math.random().toString(36).substring(2, 9).toUpperCase();
  }, []);

  return (
    <AppContext.Provider
      value={{
        username,
        setUsername,
        hasNewNotifications,
        setHasNewNotifications,
        hasNewMessages,
        setHasNewMessages,
        darkMode,
        setDarkMode,
        uid,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};