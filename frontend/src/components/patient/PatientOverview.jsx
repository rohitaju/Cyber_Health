import React from 'react';
import { Activity, Heart, Thermometer, Droplets, Calendar, Clock, Bell, UserCheck, FileText, Pill } from 'lucide-react';

function PatientOverview({ patientId }) {
  const wearables = {
    heartRate: 72,
    bloodPressure: '120/80',
    temperature: 98.6,
    oxygen: 98
  };

  const dailyUpdates = [
    { id: 1, text: 'Take Metformin', time: '8:00 AM', type: 'medicine' },
    { id: 2, text: 'Appointment', time: '4:00 PM', type: 'appointment' },
    { id: 3, text: 'HbA1c Blood Test Due', time: 'Tomorrow', type: 'lab' }
  ];

  return (
    <div>
      {/* Welcome Area */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 style={{ fontSize: '2rem', margin: '0 0 0.5rem 0' }}>Good Morning, Ravi</h2>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.2)', color: '#10b981', padding: '0.5rem 1rem', borderRadius: '999px', fontWeight: 'bold' }}>
            <Activity size={18} /> Health Status: Stable
          </div>
        </div>
      </div>

      <div className="grid-container mb-6" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Daily Updates */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>
            <Bell size={20} /> Daily Updates
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {dailyUpdates.map(update => (
              <div key={update.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', borderLeft: update.type === 'medicine' ? '4px solid #ef4444' : update.type === 'appointment' ? '4px solid #3b82f6' : '4px solid #f59e0b' }}>
                <span style={{ fontWeight: 'bold' }}>{update.text}</span>
                <span style={{ color: 'var(--text-muted)' }}>{update.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Doctor */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>
            <UserCheck size={20} /> Active Doctor
          </h3>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '1.5rem', borderRadius: '12px' }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>
              DS
            </div>
            <div>
              <h2 style={{ margin: '0 0 0.25rem 0' }}>Dr. Sharma</h2>
              <p style={{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '1.1rem' }}>Cardiologist</p>
              <span style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 'bold' }}>Access Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Health Summary */}
      <h3 style={{ marginBottom: '1rem' }}>Quick Health Summary</h3>
      <div className="grid-container mb-6">
        <div className="glass-panel p-4 flex items-center justify-between">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Reports</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>18</div>
          </div>
          <FileText size={32} color="var(--accent)" style={{ opacity: 0.5 }} />
        </div>
        <div className="glass-panel p-4 flex items-center justify-between">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Prescriptions</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>12</div>
          </div>
          <Pill size={32} color="#ef4444" style={{ opacity: 0.5 }} />
        </div>
        <div className="glass-panel p-4 flex items-center justify-between">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Appointments</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>4</div>
          </div>
          <Calendar size={32} color="var(--primary)" style={{ opacity: 0.5 }} />
        </div>
        <div className="glass-panel p-4 flex items-center justify-between">
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Allergies</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>2</div>
          </div>
          <Activity size={32} color="#f59e0b" style={{ opacity: 0.5 }} />
        </div>
      </div>

      {/* Wearables */}
      <h3 style={{ marginBottom: '1rem' }}>Live Vitals</h3>
      <div className="grid-container mb-4">
        <div className="glass-panel p-4 flex items-center gap-4">
          <div style={{ background: 'rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Heart size={32} color="#ef4444" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Heart Rate</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{wearables.heartRate} bpm</div>
          </div>
        </div>
        
        <div className="glass-panel p-4 flex items-center gap-4">
          <div style={{ background: 'rgba(59, 130, 246, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Activity size={32} color="var(--primary)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Blood Pressure</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{wearables.bloodPressure}</div>
          </div>
        </div>

        <div className="glass-panel p-4 flex items-center gap-4">
          <div style={{ background: 'rgba(245, 158, 11, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Thermometer size={32} color="#f59e0b" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Temperature</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{wearables.temperature} °F</div>
          </div>
        </div>

        <div className="glass-panel p-4 flex items-center gap-4">
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '50%' }}>
            <Droplets size={32} color="var(--accent)" />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)' }}>Oxygen Level</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{wearables.oxygen}%</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientOverview;
