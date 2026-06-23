import React from 'react';
import { Activity, ShieldCheck, ArrowRight, UserCircle, ActivitySquare, Shield, HeartPulse, Clock, User } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import './LandingPage.css';

function LandingPage({ onLogin }) {

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const email = user.email;

      // Hardcoded role routing based on Firebase email
      if (email === 'rohitaju21@gmail.com') {
        onLogin('doctor', 'DOC001');
      } else if (email === 'rohitpay21@gmail.com') {
        onLogin('patient', 'PAT101');
      } else {
        alert('Unauthorized email address. Please use registered accounts.');
        auth.signOut();
      }
    } catch (error) {
      console.error("Firebase Login Error:", error);
      alert('Failed to login with Google.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
      color: '#0f172a',
      position: 'absolute',
      top: 0,
      left: 0,
      zIndex: 9999,
      overflowY: 'auto'
    }}>
      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '10%', left: '20%', width: '300px', height: '300px', background: 'rgba(59, 130, 246, 0.15)', filter: 'blur(100px)', borderRadius: '50%', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '20%', width: '400px', height: '400px', background: 'rgba(139, 92, 246, 0.15)', filter: 'blur(120px)', borderRadius: '50%', zIndex: 0 }}></div>

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 3rem', zIndex: 10, background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(0,0,0,0.05)', position: 'sticky', top: 0, boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', padding: '0.4rem', borderRadius: '8px' }}>
            <Activity size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>HealthNet</span>
        </div>
        
        <button 
          className="btn hover-lift" 
          style={{ background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.5rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.4)' }}
          onClick={handleGoogleLogin}
        >
          <UserCircle size={20} /> Login with Google
        </button>
      </nav>

      <div className="home-page animate-fade-in" style={{ padding: '0' }}>
        <section className="hero-section" style={{ maxWidth: '1200px', margin: '0 auto', zIndex: 1, position: 'relative' }}>
          <div className="hero-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', padding: '0 2rem' }}>
            <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(37, 99, 235, 0.1)', padding: '0.5rem 1rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: '600', color: '#2563eb', width: 'fit-content', border: '1px solid rgba(37, 99, 235, 0.2)' }}>
                <span className="badge-dot" style={{ width: '8px', height: '8px', background: '#2563eb', borderRadius: '50%' }}></span>
                Next-Generation Healthcare Experience
              </div>
              <h1 className="hero-title" style={{ fontSize: '4rem', lineHeight: '1.1', letterSpacing: '-1px', margin: 0, color: '#0f172a' }}>
                Patient-Sovereign <br/>
                <span style={{ background: 'linear-gradient(to right, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Healthcare Network</span>
              </h1>
              <p className="hero-subtitle" style={{ fontSize: '1.1rem', color: '#475569', maxWidth: '480px', margin: 0, lineHeight: 1.6 }}>
                Book appointments, track wellness metrics, and manage your cryptographic medical records—all in one beautifully designed zero-trust platform.
              </p>
              <div className="hero-actions" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button onClick={handleGoogleLogin} className="hover-lift" style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.8rem 2rem', fontSize: '1.05rem', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.4)' }}>
                  Access Your Vault <ArrowRight size={18} />
                </button>
                <button onClick={handleGoogleLogin} className="hover-lift" style={{ background: 'white', color: '#0f172a', border: '1px solid rgba(0,0,0,0.1)', padding: '0.8rem 2rem', fontSize: '1.05rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                  Doctor Login
                </button>
              </div>
              <div className="trust-indicators" style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '0.9rem', color: '#64748b', fontWeight: '500' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Shield size={16} color="#10b981" /> Encrypted</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16} color="#10b981" /> Immutable Audit</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={16} color="#10b981" /> Sovereign</span>
              </div>
            </div>
            
            <div className="hero-visual" style={{ position: 'relative', perspective: '1000px' }}>
              <div style={{ width: '100%', maxWidth: '500px', padding: '1.5rem', marginLeft: 'auto', transform: 'rotateY(-5deg) rotateX(5deg)', background: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(255,255,255,1)', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0,0,0,0.05)', backdropFilter: 'blur(10px)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #3b82f6)' }}></div>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '1.1rem', color: '#0f172a' }}>Good morning, Rohit</div>
                      <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Vault Status: Encrypted & Secured</div>
                    </div>
                  </div>
                  <ActivitySquare color="#3b82f6" size={24} />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid #e2e8f0' }}>
                    <HeartPulse color="#ef4444" size={20} />
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>72 bpm</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Heart Rate</div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem', border: '1px solid #e2e8f0' }}>
                    <Shield color="#10b981" size={20} />
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0f172a' }}>Active</div>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Smart Contracts</div>
                  </div>
                  <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem', gridColumn: 'span 2', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Active Consent</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e2e8f0' }}></div>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.95rem', color: '#0f172a' }}>Dr. Sarah Jenkins</div>
                        <div style={{ fontSize: '0.85rem', color: '#3b82f6', fontWeight: '500' }}>Full Access Granted</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Strip */}
        <section style={{ maxWidth: '1200px', margin: '0 auto 6rem auto', padding: '0 2rem', zIndex: 1, position: 'relative' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>2,500+</div>
              <div style={{ fontWeight: '500', color: '#64748b' }}>Trusted Doctors</div>
            </div>
            <div style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>150k</div>
              <div style={{ fontWeight: '500', color: '#64748b' }}>Encrypted Logs</div>
            </div>
            <div style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>1M+</div>
              <div style={{ fontWeight: '500', color: '#64748b' }}>Records Secured</div>
            </div>
            <div style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #2563eb, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>100%</div>
              <div style={{ fontWeight: '500', color: '#64748b' }}>Zero-Trust Integrity</div>
            </div>
          </div>
        </section>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hover-lift {
          transition: all 0.2s ease;
        }
        .hover-lift:hover {
          transform: translateY(-2px);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr !important;
          }
          .hero-title {
            font-size: 3rem !important;
          }
          .hero-visual {
            margin-top: 2rem;
          }
        }
      `}} />
    </div>
  );
}

export default LandingPage;
