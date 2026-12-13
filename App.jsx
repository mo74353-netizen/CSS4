import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import AboutUs from './AboutUs';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-container">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <p>Donde cada hoja transforma tu espacio en un refugio verde.</p>
            <button type="button" onClick={handleGetStarted}>
              Comenzar
            </button>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList onGoHome={() => setShowProductList(false)} />
      )}
    </div>
  );
}

export default App;
