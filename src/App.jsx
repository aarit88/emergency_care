import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PageWrapper from './components/Layout/PageWrapper';
import Home from './pages/Home';
import PatientInput from './pages/PatientInput';
import RiskAnalysis from './pages/RiskAnalysis';
import Admin from './pages/Admin';
import UserDashboard from './pages/UserDashboard';
import AmbulanceDashboard from './pages/AmbulanceDashboard';
import HospitalDashboard from './pages/HospitalDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <PageWrapper>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patient-input" element={<PatientInput />} />
          <Route path="/risk-analysis" element={<RiskAnalysis />} />
          <Route path="/dashboard" element={<Admin />} />
          <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/emergency" element={<Navigate to="/user-dashboard" replace />} />
          <Route path="/ambulance-dashboard" element={<AmbulanceDashboard />} />
          <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
        </Routes>
      </PageWrapper>
    </BrowserRouter>
  );
}

