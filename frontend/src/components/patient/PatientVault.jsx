import React, { useState } from 'react';
import { FileText, Lock, ShieldCheck, Download, UploadCloud, FileSearch, Cpu, CheckCircle } from 'lucide-react';

function PatientVault({ patientId }) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStep, setUploadStep] = useState(0);

  const [files, setFiles] = useState([
    { id: 1, name: 'Cardiology_ECG_Report.pdf', type: 'Clinical Report', date: '2026-06-20', size: '2.4 MB', encrypted: true },
    { id: 2, name: 'Blood_Panel_Comprehensive.pdf', type: 'Lab Result', date: '2026-06-15', size: '1.1 MB', encrypted: true },
    { id: 3, name: 'Prescription_Lisinopril.pdf', type: 'Prescription', date: '2026-05-10', size: '0.4 MB', encrypted: true }
  ]);

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadStep(0);
    
    // Simulate Image -> OCR -> Extract Text -> Structured Record
    setTimeout(() => setUploadStep(1), 1000); // OCR Extracting
    setTimeout(() => setUploadStep(2), 2500); // AI Structuring
    setTimeout(() => setUploadStep(3), 4000); // AES-256 Encrypting
    setTimeout(() => {
      setIsUploading(false);
      setFiles([{ id: 4, name: 'New_Handwritten_Prescription.jpg', type: 'Prescription', date: '2026-06-21', size: '1.8 MB', encrypted: true }, ...files]);
    }, 5000); // Done
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Lock size={24} color="var(--accent)" /> My Secure Vault
          </h3>
          <p style={{ color: 'var(--text-muted)' }}>All files are AES-256 encrypted. Only you hold the decryption key.</p>
        </div>
        <button className="btn" style={{ background: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }} onClick={simulateUpload} disabled={isUploading}>
          <UploadCloud size={18} /> {isUploading ? 'Processing...' : 'Upload Document'}
        </button>
      </div>

      {/* OCR Simulation Pipeline Modal */}
      {isUploading && (
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary)' }}>
          <h4 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Cpu size={20} color="var(--primary)" /> OCR Pipeline & Structuring Engine
          </h4>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
            
            {/* Progress Bar Background */}
            <div style={{ position: 'absolute', top: '20px', left: '10%', right: '10%', height: '4px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }}></div>
            {/* Progress Bar Fill */}
            <div style={{ position: 'absolute', top: '20px', left: '10%', width: `${(uploadStep / 3) * 80}%`, height: '4px', background: 'var(--primary)', zIndex: 0, transition: 'width 0.5s ease' }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1, opacity: uploadStep >= 0 ? 1 : 0.5 }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: uploadStep > 0 ? 'var(--primary)' : 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <UploadCloud size={20} color={uploadStep > 0 ? 'white' : 'var(--text-muted)'} />
              </div>
              <span style={{ fontSize: '0.85rem' }}>Upload Image</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1, opacity: uploadStep >= 1 ? 1 : 0.5 }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: uploadStep > 1 ? 'var(--primary)' : 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <FileSearch size={20} color={uploadStep > 1 ? 'white' : 'var(--text-muted)'} />
              </div>
              <span style={{ fontSize: '0.85rem' }}>PaddleOCR</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1, opacity: uploadStep >= 2 ? 1 : 0.5 }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: uploadStep > 2 ? 'var(--primary)' : 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <Cpu size={20} color={uploadStep > 2 ? 'white' : 'var(--text-muted)'} />
              </div>
              <span style={{ fontSize: '0.85rem' }}>AI Structuring</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', zIndex: 1, opacity: uploadStep >= 3 ? 1 : 0.5 }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: uploadStep >= 3 ? 'var(--accent)' : 'rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ShieldCheck size={20} color={uploadStep >= 3 ? 'white' : 'var(--text-muted)'} />
              </div>
              <span style={{ fontSize: '0.85rem' }}>AES-256 Vault</span>
            </div>
            
          </div>
          
          <div style={{ marginTop: '1.5rem', background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '8px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            {uploadStep === 0 && "> Initializing secure upload to temporary buffer..."}
            {uploadStep === 1 && "> OCR Engine running: Extracting handwritten text from image..."}
            {uploadStep === 2 && "> AI Structuring: Extracted {medicine: 'Paracetamol', dosage: '500mg', frequency: 'Twice Daily'}"}
            {uploadStep === 3 && "> Structured record created. Encrypting blob with Vault Key A... Stored securely in MinIO."}
          </div>
        </div>
      )}

      <div className="grid-container mb-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {files.map(file => (
          <div key={file.id} className="glass-panel hover-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'all 0.3s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '1rem', borderRadius: '12px' }}>
                <FileText size={32} color="var(--accent)" />
              </div>
              <div style={{ background: 'rgba(16, 185, 129, 0.2)', color: 'var(--accent)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={12} /> ENCRYPTED
              </div>
            </div>
            
            <div>
              <h4 style={{ margin: '0 0 0.25rem 0', wordBreak: 'break-all' }}>{file.name}</h4>
              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{file.type} • {file.size}</p>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Uploaded: {file.date}</p>
            </div>

            <button className="btn" style={{ marginTop: 'auto', background: 'rgba(255,255,255,0.05)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
              <Download size={16} /> Decrypt & Download
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PatientVault;
