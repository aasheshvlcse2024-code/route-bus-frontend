import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import BusManagement from './pages/BusManagement';
import RouteManagement from './pages/RouteManagement';

import './App.css';

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/bus" element={<BusManagement />} />

                <Route path="/route" element={<RouteManagement />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;