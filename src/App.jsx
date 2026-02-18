import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardLayout from './layouts/DashboardLayout';
import { DashboardHome, Practice, Assessments, Resources, Profile } from './pages/Dashboard';
import TestChecklist from './pages/TestChecklist';
import ShipLocked from './pages/ShipLocked';
import ProofPage from './pages/ProofPage';

function App() {
    return (
        <BrowserRouter basename="/job2-final/">
            <Routes>
                <Route path="/" element={<LandingPage />} />

                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<DashboardHome />} />
                    <Route path="practice" element={<Practice />} />
                    <Route path="assessments" element={<Assessments />} />
                    <Route path="resources" element={<Resources />} />
                    <Route path="profile" element={<Profile />} />
                </Route>

                <Route path="/prp/07-test" element={<TestChecklist />} />
                <Route path="/prp/08-ship" element={<ShipLocked />} />
                <Route path="/prp/proof" element={<ProofPage />} />

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
