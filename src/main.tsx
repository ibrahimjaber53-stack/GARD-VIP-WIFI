import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Only register service worker if running on http/https to prevent crashes on file:// protocol inside WebViews
    const isLocalFile = window.location.protocol === 'file:';
    if (!isLocalFile) {
      try {
        navigator.serviceWorker.register('sw.js', { scope: './' })
          .then((registration) => {
            console.log('ServiceWorker registered successfully with scope:', registration.scope);
          })
          .catch((error) => {
            console.warn('ServiceWorker registration failed:', error);
          });
      } catch (err) {
        console.warn('ServiceWorker registration threw an exception:', err);
      }
    } else {
      console.log('ServiceWorker registration skipped on local file:// protocol.');
    }
  });
}
