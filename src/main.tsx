import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { AppRoutes } from './app/router';
import { getInitialTheme } from './styles/theme';
import './index.css';

document.documentElement.dataset.theme = getInitialTheme();

const root = document.getElementById('root');
if (!root) {
  throw new Error('Sparkora requires a #root element in index.html');
}

createRoot(root).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
);
