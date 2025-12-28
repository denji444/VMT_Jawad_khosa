import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';

import Home from './pages/Home';

import TripPlanner from './pages/TripPlanner';

import Dashboard from './pages/Dashboard';

import Admin from './pages/Admin';

import BookingPage from './pages/BookingPage';
import About from './pages/About';
import Service from './pages/Service';
import DesignVariant1 from './pages/DesignVariant1';
import DesignVariant2 from './pages/DesignVariant2';
import DesignVariant3 from './pages/DesignVariant3';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Design Variants - Standalone */}
          <Route path="/design/v1" element={<DesignVariant1 />} />
          <Route path="/design/v2" element={<DesignVariant2 />} />
          <Route path="/design/v3" element={<DesignVariant3 />} />

          {/* Main App - Wrapped in Layout */}
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/trip-planner" element={<TripPlanner />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/book/:id" element={<BookingPage />} />
                <Route path="/about" element={<About />} />
                <Route path="/service" element={<Service />} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
