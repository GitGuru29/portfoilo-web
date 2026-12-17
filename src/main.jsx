import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import { startAnalytics } from './services/analytics';
import './index.css';
import './motionlab/motionlab.css';
import './pages/portfolio.css';
import './pages/demos.css';
import './pages/work.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ErrorBoundary>
            <App />
        </ErrorBoundary>
    </React.StrictMode>,
);

startAnalytics();
