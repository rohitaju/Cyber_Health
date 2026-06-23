# Patient-Sovereign Prescription Intelligence Network - Ecosystem Starter

Write-Host "Starting Module 2: Patient Vault Backend (Port 8000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'module 2 - A\backend'; uvicorn 09_main:app --host 127.0.0.1 --port 8000 --reload"

Write-Host "Starting Module 3: Doctor Intelligence Backend (Port 5000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "python app.py"

Write-Host "Starting Module 4: Governance Backend (Port 8004)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'module4\backend'; uvicorn main:app --host 127.0.0.1 --port 8004 --reload"

Write-Host "Starting Unified Frontend (Port 5173)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'frontend'; npm run dev"

Write-Host "Ecosystem Successfully Launched! All microservices are running in their respective windows." -ForegroundColor Yellow
Write-Host "Frontend is available at http://localhost:5173" -ForegroundColor White
