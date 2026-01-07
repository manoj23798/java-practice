import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import LaptopList from './components/LaptopList';
import LaptopForm from './components/LaptopForm';
import SaleList from './components/SaleList';
import SaleForm from './components/SaleForm';
import Reports from './components/Reports';

function App() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Laptop System</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item"><Link className="nav-link" to="/laptops">Laptops</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/sales">Sales</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/reports">Reports</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/laptops" element={<LaptopList />} />
          <Route path="/laptops/new" element={<LaptopForm />} />
          <Route path="/laptops/edit/:id" element={<LaptopForm />} />
          <Route path="/sales" element={<SaleList />} />
          <Route path="/sales/new" element={<SaleForm />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center mt-5">
      <h1>Welcome to Laptop Sales & Stock Management</h1>
      <p>Select an option from the menu.</p>
    </div>
  );
}

export default App;
