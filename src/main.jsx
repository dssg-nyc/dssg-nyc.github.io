import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { initConsent } from './consent/consent';
import './main.css';

initConsent();

const grantPreview = import.meta.env.VITE_GRANT_REVIEW_MODE === 'true';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      {grantPreview ? <BrowserRouter><App /></BrowserRouter> : <HashRouter><App /></HashRouter>}
    </HelmetProvider>
  </React.StrictMode>
);