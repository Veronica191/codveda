import { createContext,useState } from "react";

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [username, setUsername] = useState("Veronica");

  return (
    <AppContext.Provider value={{ username, setUsername }}>
      {children}
    </AppContext.Provider>
  );
}
