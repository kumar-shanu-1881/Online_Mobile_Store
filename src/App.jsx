import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Home from './components/Home';
import Contact from './components/Contact';
import Shop from './components/Shop';

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/Shop" element={<Shop />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;