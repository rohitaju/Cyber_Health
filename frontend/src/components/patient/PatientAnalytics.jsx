import React from 'react';
import { Activity, TrendingUp, TrendingDown, CheckCircle, AlertCircle } from 'lucide-react';

function PatientAnalytics({ patientId }) {
  const compliance = {
    medication: 82,
    appointment: 85
  };

  const aiInsights = [
    { id: 1, text: "Blood Sugar Reduced 12% over the last 3 months.", type: 'positive' },
    { id: 2, text: "Medication Compliance Improved by 5% this week.", type: 'positive' },
    { id: 3, text: "Missed Cardiology appointment last week. Rescheduling is recommended.", type: 'warning' }
  ];

  return (
    <div>
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Activity size={24} color="var(--primary)" /> Health Analytics Engine
      </h3>

      {/* AI Insights Summary */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <h4 style={{ color: 'var(--accent)', marginBottom: '1rem' }}>AI Insight Generator</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {aiInsights.map(insight => (
            <div key={insight.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '0.75rem 1rem', borderRadius: '8px', borderLeft: insight.type === 'positive' ? '4px solid #10b981' : '4px solid #f59e0b' }}>
              {insight.type === 'positive' ? <TrendingDown size={18} color="#10b981" /> : <AlertCircle size={18} color="#f59e0b" />}
              <span>{insight.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-container" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Compliance */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem' }}>Compliance Metrics</h4>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Medication Taken</span>
              <span style={{ fontWeight: 'bold' }}>{compliance.medication}%</span>
            </div>
            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${compliance.medication}%`, height: '100%', background: 'var(--primary)', borderRadius: '999px' }}></div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span>Appointments Attended (12/14)</span>
              <span style={{ fontWeight: 'bold' }}>{compliance.appointment}%</span>
            </div>
            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
              <div style={{ width: `${compliance.appointment}%`, height: '100%', background: 'var(--accent)', borderRadius: '999px' }}></div>
            </div>
          </div>
        </div>

        {/* Health Trends */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h4 style={{ marginBottom: '1.5rem' }}>Health Trends</h4>
          
          {/* Mock Graph: Blood Sugar */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Blood Sugar (Last 6 Months)</div>
            <div style={{ height: '60px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              {[140, 135, 125, 130, 115, 110].map((val, i) => (
                <div key={i} style={{ flex: 1, background: 'var(--primary)', height: `${(val/150)*100}%`, borderRadius: '4px 4px 0 0', opacity: 0.8 }} title={val}></div>
              ))}
            </div>
          </div>

          {/* Mock Graph: Weight */}
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Weight - lbs (Last 6 Months)</div>
            <div style={{ height: '60px', display: 'flex', alignItems: 'flex-end', gap: '4px' }}>
              {[185, 184, 182, 180, 178, 175].map((val, i) => (
                <div key={i} style={{ flex: 1, background: 'var(--accent)', height: `${(val/200)*100}%`, borderRadius: '4px 4px 0 0', opacity: 0.8 }} title={val}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PatientAnalytics;
