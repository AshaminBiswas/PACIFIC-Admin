import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { registerPwaServiceWorker } from './utils/registerServiceWorker';
import { reloadOnStaleChunk } from './utils/lazyWithRetry';

if (typeof window !== 'undefined') {
  window.addEventListener('vite:preloadError', (event: Event) => {
    const payload = (event as CustomEvent).detail || new Error('Failed to fetch dynamically imported module');
    if (reloadOnStaleChunk(payload)) {
      event.preventDefault();
    }
  });
}

registerPwaServiceWorker();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
