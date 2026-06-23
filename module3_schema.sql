-- Module 3: Doctor Clinical Intelligence Database Schema

-- 1. Doctors Table
CREATE TABLE IF NOT EXISTS doctors (
    doctor_code VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    specialty VARCHAR(255),
    current_status VARCHAR(50) DEFAULT 'ACTIVE',
    access_count INTEGER DEFAULT 0,
    nfc_tag_id VARCHAR(255)
);
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS name VARCHAR(255);
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS specialty VARCHAR(255);
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS current_status VARCHAR(50) DEFAULT 'ACTIVE';
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS access_count INTEGER DEFAULT 0;
ALTER TABLE doctors ADD COLUMN IF NOT EXISTS nfc_tag_id VARCHAR(255);

-- 2. NFC Access Logs
CREATE TABLE IF NOT EXISTS nfc_access_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    action VARCHAR(100),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details TEXT
);
ALTER TABLE nfc_access_logs ADD COLUMN IF NOT EXISTS action VARCHAR(100);
ALTER TABLE nfc_access_logs ADD COLUMN IF NOT EXISTS timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW();
ALTER TABLE nfc_access_logs ADD COLUMN IF NOT EXISTS details TEXT;

-- 3. Doctor Activity Logs
CREATE TABLE IF NOT EXISTS doctor_activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    action VARCHAR(255),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details JSONB
);
ALTER TABLE doctor_activity_logs ADD COLUMN IF NOT EXISTS action VARCHAR(255);
ALTER TABLE doctor_activity_logs ADD COLUMN IF NOT EXISTS timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW();
ALTER TABLE doctor_activity_logs ADD COLUMN IF NOT EXISTS details JSONB;

-- 4. Doctor-Patient Mapping
CREATE TABLE IF NOT EXISTS doctor_patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    patient_id VARCHAR(50) NOT NULL,
    patient_name VARCHAR(255),
    risk_level VARCHAR(50),
    last_visit TIMESTAMP WITH TIME ZONE
);
ALTER TABLE doctor_patients ADD COLUMN IF NOT EXISTS patient_name VARCHAR(255);
ALTER TABLE doctor_patients ADD COLUMN IF NOT EXISTS risk_level VARCHAR(50);
ALTER TABLE doctor_patients ADD COLUMN IF NOT EXISTS last_visit TIMESTAMP WITH TIME ZONE;

-- 5. Appointments
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    patient_id VARCHAR(50),
    patient_name VARCHAR(255),
    appointment_date TIMESTAMP WITH TIME ZONE,
    status VARCHAR(50) DEFAULT 'SCHEDULED',
    reason TEXT
);
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS patient_name VARCHAR(255);
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS appointment_date TIMESTAMP WITH TIME ZONE;
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'SCHEDULED';
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS reason TEXT;

-- 6. Doctor Reports
CREATE TABLE IF NOT EXISTS doctor_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    patient_id VARCHAR(50),
    diagnosis TEXT,
    clinical_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
ALTER TABLE doctor_reports ADD COLUMN IF NOT EXISTS patient_id VARCHAR(50);
ALTER TABLE doctor_reports ADD COLUMN IF NOT EXISTS diagnosis TEXT;
ALTER TABLE doctor_reports ADD COLUMN IF NOT EXISTS clinical_notes TEXT;
ALTER TABLE doctor_reports ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- 7. Patient Records (General)
CREATE TABLE IF NOT EXISTS patient_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id VARCHAR(50),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    diagnosis TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
ALTER TABLE patient_records ADD COLUMN IF NOT EXISTS doctor_code VARCHAR(50) REFERENCES doctors(doctor_code);
ALTER TABLE patient_records ADD COLUMN IF NOT EXISTS diagnosis TEXT;
ALTER TABLE patient_records ADD COLUMN IF NOT EXISTS notes TEXT;
ALTER TABLE patient_records ADD COLUMN IF NOT EXISTS created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW();

-- 8. Prescriptions
CREATE TABLE IF NOT EXISTS prescriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    patient_id VARCHAR(50),
    medicine_name VARCHAR(255),
    dosage VARCHAR(100),
    frequency VARCHAR(100),
    duration VARCHAR(100),
    condition VARCHAR(255),
    risk_level VARCHAR(50),
    validated_by_ai BOOLEAN DEFAULT FALSE,
    doctor_confirmed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS medicine_name VARCHAR(255);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS dosage VARCHAR(100);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS frequency VARCHAR(100);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS duration VARCHAR(100);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS condition VARCHAR(255);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS risk_level VARCHAR(50);
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS validated_by_ai BOOLEAN DEFAULT FALSE;
ALTER TABLE prescriptions ADD COLUMN IF NOT EXISTS doctor_confirmed BOOLEAN DEFAULT FALSE;

-- 9. AI Reviews
CREATE TABLE IF NOT EXISTS ai_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    doctor_code VARCHAR(50) REFERENCES doctors(doctor_code),
    patient_id VARCHAR(50),
    report_id UUID REFERENCES doctor_reports(id),
    risk_level VARCHAR(50),
    confidence NUMERIC,
    raw_ai_output TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
ALTER TABLE ai_reviews ADD COLUMN IF NOT EXISTS risk_level VARCHAR(50);
ALTER TABLE ai_reviews ADD COLUMN IF NOT EXISTS confidence NUMERIC;
ALTER TABLE ai_reviews ADD COLUMN IF NOT EXISTS raw_ai_output TEXT;

-- 10. AI Findings
CREATE TABLE IF NOT EXISTS ai_findings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id UUID REFERENCES doctor_reports(id),
    category VARCHAR(100),
    finding_text TEXT,
    evidence_used TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
ALTER TABLE ai_findings ADD COLUMN IF NOT EXISTS category VARCHAR(100);
ALTER TABLE ai_findings ADD COLUMN IF NOT EXISTS finding_text TEXT;
ALTER TABLE ai_findings ADD COLUMN IF NOT EXISTS evidence_used TEXT;


-- Disable Row Level Security (RLS) to ensure the REST API can access them seamlessly for local testing
ALTER TABLE doctors DISABLE ROW LEVEL SECURITY;
ALTER TABLE nfc_access_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE doctor_activity_logs DISABLE ROW LEVEL SECURITY;
ALTER TABLE doctor_patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE doctor_reports DISABLE ROW LEVEL SECURITY;
ALTER TABLE patient_records DISABLE ROW LEVEL SECURITY;
ALTER TABLE prescriptions DISABLE ROW LEVEL SECURITY;
ALTER TABLE ai_reviews DISABLE ROW LEVEL SECURITY;
ALTER TABLE ai_findings DISABLE ROW LEVEL SECURITY;

-- Seed initial data has been moved to module3_seed.sql to avoid SQL parser conflicts!
