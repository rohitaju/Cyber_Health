Write-Host "Installing dependencies..."
pip install -r requirements.txt
pip install "numpy<2.0,>=1.25"

Write-Host "Running PyInstaller..."
# Using ; for Windows path separator in add-data
pyinstaller --noconfirm --onefile --windowed --add-data "frontend_build;frontend_build" desktop_launcher.py

Write-Host "Build complete! Executable is located in dist\desktop_launcher.exe"
