import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import LogRocket from 'logrocket';
import * as Sentry from '@sentry/react';

LogRocket.init('u7nnwv/my-app');

Sentry.init({
  dsn: 'https://3e2b0234afe8fc94b1b23773b7383df5@o4511178849845248.ingest.us.sentry.io/4511178862100480',
});

LogRocket.getSessionURL(sessionURL => {
  Sentry.getCurrentScope().setExtra('sessionURL', sessionURL);
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
