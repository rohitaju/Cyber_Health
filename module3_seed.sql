-- Seed initial data for DOC001 so the dashboard has something to show!
INSERT INTO doctors (doctor_code, name, specialty, current_status, access_count, nfc_tag_id) 
VALUES ('DOC001', 'Dr. Sarah Jenkins', 'Cardiology', 'ACTIVE', 12, 'NFC-1234')
ON CONFLICT (doctor_code) DO NOTHING;

INSERT INTO doctor_patients (doctor_code, patient_id, patient_name, risk_level, last_visit)
VALUES 
('DOC001', 'PAT101', 'Alice Smith', 'Moderate', NOW() - INTERVAL '2 days'),
('DOC001', 'PAT102', 'Bob Johnson', 'High', NOW() - INTERVAL '1 week')
ON CONFLICT DO NOTHING;

INSERT INTO appointments (doctor_code, patient_id, patient_name, appointment_date, status, reason)
VALUES
('DOC001', 'PAT103', 'Charlie Brown', NOW() + INTERVAL '1 day', 'SCHEDULED', 'Routine Checkup'),
('DOC001', 'PAT104', 'Diana Prince', NOW() + INTERVAL '2 days', 'SCHEDULED', 'Consultation')
ON CONFLICT DO NOTHING;

INSERT INTO doctor_activity_logs (doctor_code, action, timestamp, details)
VALUES
('DOC001', 'LOGGED_IN', NOW() - INTERVAL '2 hours', '{"method": "password"}'),
('DOC001', 'REVIEWED_PATIENT', NOW() - INTERVAL '1 hour', '{"patient_id": "PAT101"}')
ON CONFLICT DO NOTHING;
