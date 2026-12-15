import React from 'react';
import { createRoot } from 'react-dom/client';
import 'maplibre-gl/dist/maplibre-gl.css';
import '../../src/style.css';
import { Map } from '../../src/Map';

function App() {
  return (
    <main className="page">
      <header className="header">
        <h1>
          A map component.<br />
          <span>Nothing more.</span>
        </h1>
        <p>
          A minimal maplib map, ready to drop
          into a React application.
        </p>
      </header>

      <section className="map-frame" aria-label="Map demo">
        <Map center={[-79.3832, 43.6532]} zoom={11} />
      </section>

      <footer>
        <span>maplib react</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
