import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import App from './App.jsx';

import { ShopProvider } from './context/ShopContext.jsx';
import { AccountProvider } from './context/AccountContext.jsx';

import './styles/style.css';

ReactDOM.createRoot(
    document.getElementById('root')
).render(
    <React.StrictMode>
        <HashRouter>
            <ShopProvider>
                <AccountProvider>
                    <App />
                </AccountProvider>
            </ShopProvider>
        </HashRouter>
    </React.StrictMode>
);