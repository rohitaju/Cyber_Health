import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react';

function PatientAppointments({ patientId }) {
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Sarah Jenkins', specialty: 'Cardiology', date: '2026-06-25T10:00:00Z', type: 'Checkup', status: 'Approved' },
    { id: 2, doctor: 'Dr. Rajesh Kumar', specialty: 'General', date: '2026-07-02T14:30:00Z', type: 'Consultation', status: 'Pending' },
    { id: 3, doctor: 'Dr. Alan Smith', specialty: 'Pulmonology', date: '2026-05-15T09:00:00Z', type: 'Follow-up', status: 'Completed' }
  ]);

  const [isRequesting, setIsRequesting] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={24} color="var(--primary)" /> Appointment Management
        </h3>
        <button className="btn" style={{ background: 'var(--primary)' }} onClick={() => setIsRequesting(!isRequesting)}>
          {isRequesting ? 'Cancel' : '+ Request Appointment'}
        </button>
      </div>

      {isRequesting && (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid var(--primary)' }}>
          <h4 style={{ marginBottom: '1rem' }}>New Appointment Request</h4>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Doctor Specialty</label>
              <select style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '4px' }}>
                <option>Cardiology</option>
                <option>General Medicine</option>
                <option>Pulmonology</option>
              </select>
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Preferred Date</label>
              <input type="date" style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '4px' }} />
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Reason for Visit</label>
              <input type="text" placeholder="e.g. Routine Checkup" style={{ width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '0.75rem', borderRadius: '4px' }} />
            </div>
          </div>
          <button className="btn" style={{ background: 'var(--accent)', marginTop: '1rem' }} onClick={() => setIsRequesting(false)}>
            Submit Request
          </button>
        </div>
      )}

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '1rem' }}>Doctor</th>
              <th style={{ padding: '1rem' }}>Specialty</th>
              <th style={{ padding: '1rem' }}>Date & Time</th>
              <th style={{ padding: '1rem' }}>Type</th>
              <th style={{ padding: '1rem' }}>Lifecycle Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(apt => (
              <tr key={apt.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1rem', fontWeight: 'bold' }}>{apt.doctor}</td>
                <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{apt.specialty}</td>
                <td style={{ padding: '1rem' }}>{new Date(apt.date).toLocaleString()}</td>
                <td style={{ padding: '1rem' }}>{apt.type}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ 
                    background: apt.status === 'Approved' ? 'rgba(16,185,129,0.2)' : apt.status === 'Pending' ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.1)', 
                    color: apt.status === 'Approved' ? '#10b981' : apt.status === 'Pending' ? '#f59e0b' : 'var(--text-muted)', 
                    padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '4px' 
                  }}>
                    {apt.status === 'Approved' && <CheckCircle size={14} />}
                    {apt.status === 'Pending' && <Clock size={14} />}
                    {apt.status === 'Completed' && <CheckCircle size={14} />}
                    {apt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default PatientAppointments;
