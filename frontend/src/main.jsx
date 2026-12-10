import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import 'aos/dist/aos.css';
import 'swiper/css';
import 'swiper/css/pagination';
import '../css/main.css';
import '../css/components.css';
import '../css/home.css';
import '../css/explore.css';
import '../css/destination-details.css';
import '../css/responsive.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
