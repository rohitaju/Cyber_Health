import React, { useState } from 'react';
import { Shield, ShieldOff, Key, Eye, Clock, Users, UserPlus } from 'lucide-react';

function PatientAccess({ patientId }) {
  const [activeTab, setActiveTab] = useState('permissions');
  const [isInviting, setIsInviting] = useState(false);

  const permissions = [
    { id: 1, name: 'Dr. Sarah Jenkins', role: 'Doctor (Cardiology)', accessLevel: 'Full Access', status: 'Granted', expires: '2026-12-31' },
    { id: 2, name: 'Dr. Rajesh Kumar', role: 'Doctor (General)', accessLevel: 'Read Only', status: 'Granted', expires: '2026-07-02' },
    { id: 3, name: 'John Doe', role: 'Family (Son)', accessLevel: 'Full Access', status: 'Granted', expires: 'Never' },
    { id: 4, name: 'Dr. Alan Smith', role: 'Doctor (Pulmonology)', accessLevel: 'Revoked', status: 'Revoked', expires: '-' }
  ];

  const auditLogs = [
    { id: 1, action: 'Decrypted File', resource: 'Cardiology_ECG_Report.pdf', by: 'Dr. Sarah Jenkins', date: '2026-06-21T08:30:00Z', ip: '192.168.1.45' },
    { id: 2, action: 'Viewed Records', resource: 'Allergies & Vaccinations', by: 'John Doe', date: '2026-06-20T14:15:00Z', ip: '10.26.229.187' },
    { id: 3, action: 'Consent Granted', resource: 'Full Access', by: 'You (Patient)', date: '2026-06-15T11:00:00Z', ip: '127.0.0.1' },
    { id: 4, action: 'Failed Access Attempt', resource: 'Cardiology_ECG_Report.pdf', by: 'Dr. Alan Smith', date: '2026-06-10T09:45:00Z', ip: 'Unknown' }
  ];

  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Key size={24} color="var(--primary)" /> Consent & Access Control
      </h3>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className="btn" 
          style={{ background: activeTab === 'permissions' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          onClick={() => setActiveTab('permissions')}
        >
          <Shield size={18} style={{ marginRight: '0.5rem', display: 'inline' }}/> Active Permissions
        </button>
        <button 
          className="btn" 
          style={{ background: activeTab === 'audit' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          onClick={() => setActiveTab('audit')}
        >
          <Eye size={18} style={{ marginRight: '0.5rem', display: 'inline' }}/> Audit Ledger
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {activeTab === 'permissions' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <p style={{ color: 'var(--text-muted)' }}>Manage which healthcare providers and family members have cryptographic access to your health vault.</p>
              <button className="btn" style={{ background: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={() => setIsInviting(!isInviting)}>
                <UserPlus size={18} /> Invite Family
              </button>
            </div>

            {isInviting && (
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid var(--accent)', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Family Member Name</label>
                  <input type="text" placeholder="e.g. Jane Doe" style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '4px' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Relationship</label>
                  <input type="text" placeholder="e.g. Daughter" style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '4px' }} />
                </div>
                <button className="btn" style={{ background: 'var(--accent)', padding: '0.75rem 1.5rem' }} onClick={() => setIsInviting(false)}>Send Invite Link</button>
              </div>
            )}

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <th style={{ padding: '1rem' }}>Name</th>
                  <th style={{ padding: '1rem' }}>Role</th>
                  <th style={{ padding: '1rem' }}>Access Level</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {permissions.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.name}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{item.role}</td>
                    <td style={{ padding: '1rem' }}>{item.accessLevel}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ background: item.status === 'Granted' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', color: item.status === 'Granted' ? '#10b981' : '#ef4444', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem' }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      {item.status === 'Granted' ? (
                        <button style={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444', border: '1px solid #ef4444', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer' }}>Revoke</button>
                      ) : (
                        <button style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981', border: '1px solid #10b981', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer' }}>Grant</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'audit' && (
          <div>
             <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Immutable cryptographic ledger of every time your data was accessed.</p>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <th style={{ padding: '1rem' }}>Date & Time</th>
                  <th style={{ padding: '1rem' }}>Action</th>
                  <th style={{ padding: '1rem' }}>Resource</th>
                  <th style={{ padding: '1rem' }}>Actor</th>
                  <th style={{ padding: '1rem' }}>IP Address</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{new Date(item.date).toLocaleString()}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: item.action.includes('Failed') ? '#ef4444' : 'var(--text)' }}>
                        {item.action}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.resource}</td>
                    <td style={{ padding: '1rem' }}>{item.by}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientAccess;
