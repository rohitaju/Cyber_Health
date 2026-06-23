import React from 'react';

function PatientDashboard({ patientId }) {
  return (
    <div>
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
          P
        </div>
        <div>
          <h2>Patient Dashboard</h2>
          <p style={{ color: 'var(--text-muted)' }}>Logged in securely as {patientId}</p>
        </div>
      </div>

      <div className="grid-container">
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>My Health Vault</h3>
          <p>Your records are encrypted and sovereign. No one can access them without your cryptographic consent.</p>
          <div style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Recent Blood Test</span>
              <span style={{ color: 'var(--accent)' }}>View</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Cardiology Report</span>
              <span style={{ color: 'var(--accent)' }}>View</span>
            </div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Access Logs</h3>
          <p>Track exactly who viewed your data, when, and why.</p>
          <div style={{ marginTop: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Dr. Sarah Jenkins</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>2 hours ago</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Dr. Rajesh Kumar</span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Yesterday</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientDashboard;
