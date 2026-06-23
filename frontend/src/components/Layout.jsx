import { useState } from 'react';
import { Search, Bell, User, LayoutDashboard, Nfc, Users, Calendar, FilePlus2, Activity, ShieldAlert, FileSearch, ShieldCheck, Database, Network, LogOut, Key, Menu } from 'lucide-react';

function Layout({ activeTab, setActiveTab, doctorCode, userRole, onLogout, children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const doctorNav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'scanner', label: 'NFC Scanner', icon: Nfc },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'prescribe', label: 'Prescribe', icon: FilePlus2 },
    { id: 'logs', label: 'Activity Logs', icon: Activity },
  ];

  const adminNav = [
    { id: 'command-center', label: 'Command Center', icon: ShieldAlert },
    { id: 'investigations', label: 'Investigations', icon: FileSearch },
    { id: 'trust-risk', label: 'Trust & Risk', icon: ShieldCheck },
    { id: 'governance-ledger', label: 'Governance Ledger', icon: Database },
    { id: 'network-analytics', label: 'Network Analytics', icon: Network },
  ];

  const patientNav = [
    { id: 'patient-overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'patient-records', label: 'Medical Records', icon: FilePlus2 },
    { id: 'patient-vault', label: 'My Vault & OCR', icon: ShieldCheck },
    { id: 'patient-family-hub', label: 'Family Hub', icon: Users },
    { id: 'patient-analytics', label: 'Analytics', icon: Activity },
    { id: 'patient-appointments', label: 'Appointments', icon: Calendar },
    { id: 'patient-assistant', label: 'AI Assistant', icon: Network },
    { id: 'patient-access', label: 'Consent & Permissions', icon: Key },
  ];

  let currentNav = [];
  if (userRole === 'doctor') currentNav = doctorNav;
  if (userRole === 'admin') currentNav = adminNav;
  if (userRole === 'patient') currentNav = patientNav;

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false); // Close menu on mobile after selection
  };

  return (
    <div className="layout-container">
      {/* Overlay for mobile */}
      <div 
        className={`sidebar-overlay ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`} style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="sidebar-profile">
          <div className="avatar" style={{ background: userRole === 'patient' ? 'var(--accent)' : userRole === 'admin' ? 'var(--secondary)' : 'var(--primary)' }}>
            {doctorCode ? doctorCode.slice(0, 3) : 'USR'}
          </div>
          <h3 style={{ color: 'white', marginBottom: '0.2rem' }}>
            {userRole === 'patient' ? 'Patient Portal' : userRole === 'admin' ? 'Governance' : 'Doctor Portal'}
          </h3>
          <p style={{ fontSize: '0.85rem' }}>ID: {doctorCode}</p>
        </div>

        <nav style={{ flex: 1 }}>
          {currentNav.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>
        
        {/* Logout Button */}
        <div style={{ padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div 
            className="nav-item" 
            onClick={onLogout}
            style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)' }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="main-content">
        {/* Mobile Hamburger Menu */}
        <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(true)}>
          <Menu size={24} />
        </div>

        {/* Topbar */}
        <div className="topbar">
          <div>
            <h1 style={{ fontSize: '1.8rem', margin: 0 }}>Good morning, {doctorCode}</h1>
            <p style={{ marginTop: '0.25rem' }}>Get the latest updates for your hospital activities.</p>
          </div>
          
          <div className="topbar-icons">
            <div className="search-bar">
              <Search size={18} color="var(--text-muted)" />
              <input type="text" placeholder="Search..." />
            </div>
            
            <div className="icon-btn">
              <Bell size={20} />
            </div>
            <div className="icon-btn">
              <User size={20} />
            </div>
          </div>
        </div>

        {/* Dynamic Content */}
        <div style={{ flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Layout;
