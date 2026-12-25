import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NetworkOnly from './components/NetworkOnly';
import { ThemeProvider } from './contexts/ThemeContext';

function NetworkPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const dataType = urlParams.get('type') || 'biotech';
  return <NetworkOnly dataType={dataType} exploreMode={false} />;
}

function ExplorePage() {
  const urlParams = new URLSearchParams(window.location.search);
  const dataType = urlParams.get('type') || 'biotech';
  return <NetworkOnly dataType={dataType} exploreMode={true} />;
}

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<NetworkOnly dataType="biotech" exploreMode={false} />} />
          <Route path="/biotech" element={<NetworkOnly dataType="biotech" exploreMode={false} />} />
          <Route path="/tech" element={<NetworkOnly dataType="tech" exploreMode={false} />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="*" element={<NetworkOnly dataType="biotech" exploreMode={false} />} />
        </Routes>
      </ThemeProvider>
    </Router>
  );
}

export default App;
