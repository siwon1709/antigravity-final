import React from 'react';
import './App.css';
import Header from './Header';
import InfoPanel from './InfoPanel';
import GravityCanvas from './GravityCanvas';
import Footer from './Footer';

function App() {
  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <main style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <InfoPanel />
        <GravityCanvas boxCount={6} gravityValue={1.2} />
      </main>

      <Footer />
    </div>
  );
}

export default App;