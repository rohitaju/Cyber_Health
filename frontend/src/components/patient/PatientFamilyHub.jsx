import React, { useState } from 'react';
import { Home, Users, Plus, LogIn, HeartPulse, ShieldCheck, Activity, Copy, Check } from 'lucide-react';

function PatientFamilyHub({ patientId }) {
  const [hubState, setHubState] = useState('initial'); // 'initial', 'join', 'active'
  const [familyCode, setFamilyCode] = useState('');
  const [joinCodeInput, setJoinCodeInput] = useState('');
  const [copied, setCopied] = useState(false);

  // Mocked data for when inside a hub
  const familyMembers = [
    { id: 1, name: 'You (Patient)', relation: 'Self', avatar: 'P', color: 'var(--accent)', vitals: 'Heart Rate: 72 bpm', lastUpdate: 'Just now' },
    { id: 2, name: 'John Doe', relation: 'Father', avatar: 'J', color: '#3b82f6', vitals: 'Blood Pressure: 120/80', lastUpdate: '2 hours ago' },
    { id: 3, name: 'Jane Doe', relation: 'Mother', avatar: 'M', color: '#ec4899', vitals: 'Heart Rate: 68 bpm', lastUpdate: 'Yesterday' },
  ];

  const familyEvents = [
    { id: 1, text: 'John Doe updated Cardiology Report.', time: '2 hours ago', icon: <Activity size={16} color="#3b82f6" /> },
    { id: 2, text: 'Jane Doe added a new prescription.', time: 'Yesterday', icon: <ShieldCheck size={16} color="#ec4899" /> },
    { id: 3, text: 'You granted access to Dr. Sarah Jenkins.', time: '2 days ago', icon: <ShieldCheck size={16} color="var(--accent)" /> }
  ];

  const generateCode = () => {
    // Generate a random 6 character alphanumeric code
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    setFamilyCode(code);
    setHubState('active');
  };

  const joinHub = () => {
    if (joinCodeInput.trim().length >= 5) {
      setFamilyCode(joinCodeInput.toUpperCase());
      setHubState('active');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(familyCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (hubState === 'initial') {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', paddingTop: '4rem' }}>
        <div style={{ background: 'var(--primary)', width: '80px', height: '80px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: '0 10px 25px rgba(91, 109, 246, 0.4)' }}>
          <Home size={40} color="white" />
        </div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Family Health Hub</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          Create a secure, synchronized room for your family. Share health updates, view vital statistics, and manage care collectively.
        </p>

        <div className="grid-container" style={{ gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', cursor: 'pointer', border: '1px solid rgba(91, 109, 246, 0.3)' }} onClick={generateCode}>
            <div style={{ background: 'rgba(91, 109, 246, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <Plus size={30} color="var(--primary)" />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Create New Hub</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Generate a secure code to invite your family members.</p>
          </div>

          <div className="glass-panel" style={{ padding: '2.5rem', textAlign: 'center', cursor: 'pointer', border: '1px solid rgba(16, 185, 129, 0.3)' }} onClick={() => setHubState('join')}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <LogIn size={30} color="var(--accent)" />
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>Join Existing Hub</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Enter a code provided by a family member to join their hub.</p>
          </div>
        </div>
      </div>
    );
  }

  if (hubState === 'join') {
    return (
      <div style={{ maxWidth: '500px', margin: '0 auto', textAlign: 'center', paddingTop: '4rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Join Family Hub</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Enter the 6-digit secure code provided by your family member.</p>
        
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <input 
            type="text" 
            placeholder="e.g. A4K9B2" 
            value={joinCodeInput}
            onChange={(e) => setJoinCodeInput(e.target.value)}
            style={{ fontSize: '1.5rem', letterSpacing: '4px', textAlign: 'center', textTransform: 'uppercase', marginBottom: '1.5rem' }}
            maxLength={6}
          />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)' }} onClick={() => setHubState('initial')}>Back</button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={joinHub} disabled={joinCodeInput.length < 5}>Join Hub</button>
          </div>
        </div>
      </div>
    );
  }

  // Active Hub State
  return (
    <div>
      {/* Top Bar Area */}
      <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(91, 109, 246, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
            <Users size={28} color="var(--primary)" />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.4rem' }}>The Doe Family Hub</h2>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>3 Members Connected</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(0,0,0,0.05)', padding: '0.5rem 1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem', border: '1px dashed rgba(0,0,0,0.2)' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 'bold' }}>Hub Code</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 'bold', letterSpacing: '2px', color: 'var(--primary)' }}>{familyCode}</span>
            </div>
            <button 
              onClick={copyToClipboard}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '6px', backgroundColor: copied ? 'rgba(16, 185, 129, 0.1)' : 'rgba(91, 109, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
            >
              {copied ? <Check size={18} color="var(--accent)" /> : <Copy size={18} color="var(--primary)" />}
            </button>
          </div>
          <button className="btn" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)' }} onClick={() => setHubState('initial')}>Leave Hub</button>
        </div>
      </div>

      <div className="grid-container" style={{ gridTemplateColumns: '2fr 1fr', alignItems: 'start' }}>
        {/* Left Column - Family Members Grid */}
        <div>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HeartPulse size={20} color="var(--primary)" /> Family Health Status
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {familyMembers.map((member) => (
              <div key={member.id} className="glass-panel" style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: member.color }}></div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: member.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: 'bold', color: 'white', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                    {member.avatar}
                  </div>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{member.name}</h4>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem' }}>{member.relation}</p>
                  </div>
                </div>

                <div style={{ background: 'rgba(0,0,0,0.03)', padding: '1rem', borderRadius: '8px' }}>
                  <p style={{ margin: '0 0 0.5rem 0', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={16} color="var(--text-muted)" /> {member.vitals}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Updated {member.lastUpdate}</p>
                </div>
                
                <button className="btn" style={{ width: '100%', marginTop: '1rem', background: 'white', color: 'var(--primary)', border: '1px solid rgba(91, 109, 246, 0.2)' }}>
                  View Full Profile
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Family Activity Feed */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} color="var(--accent)" /> Recent Activity
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {familyEvents.map((event) => (
              <div key={event.id} style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.03)', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {event.icon}
                </div>
                <div>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.95rem', lineHeight: '1.4' }}>{event.text}</p>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{event.time}</span>
                </div>
              </div>
            ))}
          </div>
          
          <button className="btn" style={{ width: '100%', marginTop: '2rem', background: 'rgba(255,255,255,0.5)', color: 'var(--text-main)' }}>
            View Full Timeline
          </button>
        </div>
      </div>
    </div>
  );
}

export default PatientFamilyHub;
