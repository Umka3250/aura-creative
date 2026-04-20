import { createContext, useContext, useState, useCallback } from 'react';
import { ThemeProvider as SCProvider } from 'styled-components';
import { lightTheme, darkTheme } from '../styles/theme';

const ThemeCtx = createContext(null);
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState('dark');

  const toggle = useCallback(() => {
    setMode((m) => (m === 'dark' ? 'light' : 'dark'));
  }, []);

  const theme = mode === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeCtx.Provider value={{ mode, toggle }}>
      <SCProvider theme={theme}>{children}</SCProvider>
    </ThemeCtx.Provider>
  );
}
