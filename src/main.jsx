import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { ThemeProvider } from './context/ThemeContext';
import AppWrapper from './AppWrapper';
import './index.css';
import '@/src1/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AppWrapper />
    </ThemeProvider>
  </StrictMode>,
);
