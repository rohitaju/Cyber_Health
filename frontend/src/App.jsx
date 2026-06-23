import { useState } from 'react';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';

// Patient Components
import PatientOverview from './components/patient/PatientOverview';
import PatientRecords from './components/patient/PatientRecords';
import PatientVault from './components/patient/PatientVault';
import PatientAccess from './components/patient/PatientAccess';
import PatientAnalytics from './components/patient/PatientAnalytics';
import PatientAssistant from './components/patient/PatientAssistant';
import PatientAppointments from './components/patient/PatientAppointments';
import PatientFamilyHub from './components/patient/PatientFamilyHub';

import NfcScanner from './NfcScanner';
import OverviewTab from './components/dashboard/OverviewTab';
import PatientsTab from './components/dashboard/PatientsTab';
import AppointmentsTab from './components/dashboard/AppointmentsTab';
import PrescribeTab from './components/dashboard/PrescribeTab';
import ActivityLogsTab from './components/dashboard/ActivityLogsTab';

import CommandCenterPage from './governance_module/pages/CommandCenterPage';
import InvestigationsPage from './governance_module/pages/InvestigationsPage';
import TrustRiskPage from './governance_module/pages/TrustRiskPage';
import GovernanceLedgerPage from './governance_module/pages/GovernanceLedgerPage';
import NetworkAnalyticsPage from './governance_module/pages/NetworkAnalyticsPage';

import './index.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null); // 'doctor', 'patient', 'admin'
  const [userId, setUserId] = useState(null);
  
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogin = (role, id) => {
    setUserRole(role);
    setUserId(id);
    setIsAuthenticated(true);
    
    if (role === 'doctor') setActiveTab('overview');
    if (role === 'patient') setActiveTab('patient-overview');
    if (role === 'admin') setActiveTab('command-center');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    setUserId(null);
  };

  // When a successful scan happens, we can automatically switch to overview
  const handleScanSuccess = (data) => {
    if (data && data.doctor_code) {
      setUserId(data.doctor_code);
      setActiveTab('overview');
    }
  };

  if (!isAuthenticated) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} doctorCode={userId} userRole={userRole} onLogout={handleLogout}>
      {/* Patient Routes */}
      {activeTab === 'patient-overview' && <PatientOverview patientId={userId} />}
      {activeTab === 'patient-records' && <PatientRecords patientId={userId} />}
      {activeTab === 'patient-vault' && <PatientVault patientId={userId} />}
      {activeTab === 'patient-family-hub' && <PatientFamilyHub patientId={userId} />}
      {activeTab === 'patient-access' && <PatientAccess patientId={userId} />}
      {activeTab === 'patient-analytics' && <PatientAnalytics patientId={userId} />}
      {activeTab === 'patient-assistant' && <PatientAssistant patientId={userId} />}
      {activeTab === 'patient-appointments' && <PatientAppointments patientId={userId} />}

      {/* Doctor Routes */}
      {activeTab === 'scanner' && (
        <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <NfcScanner onScanSuccess={handleScanSuccess} />
        </div>
      )}
      {activeTab === 'overview' && <OverviewTab doctorCode={userId} />}
      {activeTab === 'patients' && <PatientsTab doctorCode={userId} />}
      {activeTab === 'appointments' && <AppointmentsTab doctorCode={userId} />}
      {activeTab === 'prescribe' && <PrescribeTab doctorCode={userId} />}
      {activeTab === 'logs' && <ActivityLogsTab doctorCode={userId} />}
      
      {/* Admin Routes */}
      {activeTab === 'command-center' && <CommandCenterPage />}
      {activeTab === 'investigations' && <InvestigationsPage />}
      {activeTab === 'trust-risk' && <TrustRiskPage />}
      {activeTab === 'governance-ledger' && <GovernanceLedgerPage />}
      {activeTab === 'network-analytics' && <NetworkAnalyticsPage />}
    </Layout>
  );
}

export default App;
