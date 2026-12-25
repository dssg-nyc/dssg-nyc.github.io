import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { initConsent } from './consent/consent';
import './main.css';

initConsent();

// Keep old hash links (/#/blog/3) working now that routes are real paths.
if (window.location.hash.startsWith('#/')) {
  const target = new URL(window.location.hash.slice(1), window.location.origin);
  if (!target.search) target.search = window.location.search;
  window.history.replaceState(null, '', target);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter><App /></BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);