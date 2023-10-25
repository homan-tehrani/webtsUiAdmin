import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'mdb-react-ui-kit/dist/css/mdb.rtl.min.css';
import "@fortawesome/fontawesome-free/css/all.css";
import './Assets/font/IranSans/IranSans.css'
import './Assets/css/style.css'
import 'video-react/dist/video-react.css';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
reportWebVitals();
