// Entry for how-this-site-runs/index.html and 404.html. Their text is plain HTML, readable without
// JavaScript (see ADR-004 on the first page); React only adds the shared navbar and footer.
import '@fontsource-variable/montserrat';
import '@fontsource-variable/source-sans-3';
import React from 'react';
import ReactDOM from 'react-dom/client';
import Footer from './components/footer/footer.component';
import Navbar from './components/navbar/navbar.component';
import './static/main.styles.css';
import './pages/howThisSiteRuns.styles.css';

ReactDOM.createRoot(document.getElementById('navbar')!).render(
  <React.StrictMode>
    <Navbar />
  </React.StrictMode>
)

ReactDOM.createRoot(document.getElementById('footer')!).render(
  <React.StrictMode>
    <Footer />
  </React.StrictMode>
)
