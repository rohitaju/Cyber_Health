import React, { useState } from 'react';
import { Stethoscope, Pill, Syringe } from 'lucide-react';

function PatientRecords({ patientId }) {
  const [activeTab, setActiveTab] = useState('diagnoses');

  const records = {
    diagnoses: [
      { id: 1, condition: 'Hypertension', diagnosedDate: '2022-03-15', status: 'Active', doctor: 'Dr. Sarah Jenkins' },
      { id: 2, condition: 'Type 2 Diabetes', diagnosedDate: '2024-01-10', status: 'Active', doctor: 'Dr. Rajesh Kumar' },
      { id: 3, condition: 'Mild Asthma', diagnosedDate: '2015-06-22', status: 'Managed', doctor: 'Dr. Alan Smith' }
    ],
    allergies: [
      { id: 1, allergen: 'Penicillin', reaction: 'Hives, Swelling', severity: 'High' },
      { id: 2, allergen: 'Peanuts', reaction: 'Anaphylaxis', severity: 'Critical' }
    ],
    vaccinations: [
      { id: 1, vaccine: 'COVID-19 mRNA', date: '2023-11-05', provider: 'City Clinic' },
      { id: 2, vaccine: 'Influenza', date: '2025-10-12', provider: 'Dr. Sarah Jenkins' }
    ]
  };

  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem' }}>Medical Records</h3>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className="btn" 
          style={{ background: activeTab === 'diagnoses' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          onClick={() => setActiveTab('diagnoses')}
        >
          <Stethoscope size={18} style={{ marginRight: '0.5rem', display: 'inline' }}/> Diagnoses
        </button>
        <button 
          className="btn" 
          style={{ background: activeTab === 'allergies' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          onClick={() => setActiveTab('allergies')}
        >
          <Pill size={18} style={{ marginRight: '0.5rem', display: 'inline' }}/> Allergies
        </button>
        <button 
          className="btn" 
          style={{ background: activeTab === 'vaccinations' ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}
          onClick={() => setActiveTab('vaccinations')}
        >
          <Syringe size={18} style={{ marginRight: '0.5rem', display: 'inline' }}/> Vaccinations
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        {activeTab === 'diagnoses' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem' }}>Condition</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem' }}>Diagnosed Date</th>
                <th style={{ padding: '1rem' }}>Doctor</th>
              </tr>
            </thead>
            <tbody>
              {records.diagnoses.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.condition}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ background: item.status === 'Active' ? 'rgba(239,68,68,0.2)' : 'rgba(16,185,129,0.2)', color: item.status === 'Active' ? '#ef4444' : '#10b981', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem' }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>{item.diagnosedDate}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{item.doctor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'allergies' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem' }}>Allergen</th>
                <th style={{ padding: '1rem' }}>Severity</th>
                <th style={{ padding: '1rem' }}>Reaction</th>
              </tr>
            </thead>
            <tbody>
              {records.allergies.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.allergen}</td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.85rem' }}>
                      {item.severity}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{item.reaction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'vaccinations' && (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <th style={{ padding: '1rem' }}>Vaccine</th>
                <th style={{ padding: '1rem' }}>Date Administered</th>
                <th style={{ padding: '1rem' }}>Provider</th>
              </tr>
            </thead>
            <tbody>
              {records.vaccinations.map(item => (
                <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.vaccine}</td>
                  <td style={{ padding: '1rem' }}>{item.date}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{item.provider}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PatientRecords;
