import os
import sys
import threading
import webbrowser
import time
from flask import Flask, send_from_directory, jsonify
from flask_cors import CORS

# Add parent directory to sys.path to allow importing existing backend modules
parent_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
if parent_dir not in sys.path:
    sys.path.append(parent_dir)

from config import FLASK_HOST, FLASK_PORT
from routes.doctor_routes import doctor_bp
from routes.nfc_routes import nfc_bp
from routes.module3_routes import module3_bp

try:
    from routes.ai_routes import ai_bp
    HAS_AI = True
except ImportError:
    HAS_AI = False
    print("\n[WARNING] AI dependencies are still installing. The AI Reviewer tab will not work yet, but the rest of the app is running normally!\n")


def get_resource_path(relative_path):
    """
    Get the absolute path to a resource.
    Works for standard development AND when packaged by PyInstaller.
    """
    if hasattr(sys, '_MEIPASS'):
        # PyInstaller creates a temp folder and stores path in _MEIPASS
        return os.path.join(sys._MEIPASS, relative_path)
    # Normal development mode
    return os.path.join(os.path.abspath(os.path.dirname(__file__)), relative_path)

# Point Flask's static folder to our React build folder
frontend_folder = get_resource_path('frontend_build')
app = Flask(__name__, static_folder=frontend_folder, static_url_path='')

CORS(app, resources={
    r"/api/*": {
        "origins": "*"
    }
})

# Register existing API blueprints
app.register_blueprint(doctor_bp, url_prefix="/api")
app.register_blueprint(nfc_bp, url_prefix="/api")
app.register_blueprint(module3_bp, url_prefix="/api")
if HAS_AI:
    app.register_blueprint(ai_bp, url_prefix="/api")


# ==========================================
# FRONTEND SERVING & SPA FALLBACK
# ==========================================
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react_app(path):
    """
    Serve the React frontend.
    If a requested static file exists, serve it.
    If not, serve index.html to allow React Router to handle the UI route.
    """
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')


# ==========================================
# AUTO-LAUNCH BROWSER THREAD
# ==========================================
def open_browser():
    """Wait a moment for the server to start, then open the browser."""
    time.sleep(2)
    # Using 127.0.0.1 instead of 0.0.0.0 for browser launching
    host = "127.0.0.1" if FLASK_HOST == "0.0.0.0" else FLASK_HOST
    webbrowser.open(f"http://{host}:{FLASK_PORT}")


if __name__ == '__main__':
    # Start the browser-opening thread
    threading.Thread(target=open_browser, daemon=True).start()
    
    # Run the production server using Waitress
    print(f"Starting Hospital Management System Desktop on http://{FLASK_HOST}:{FLASK_PORT} ...")
    
    try:
        from waitress import serve
        serve(app, host=FLASK_HOST, port=FLASK_PORT)
    except ImportError:
        # Fallback to dev server if waitress isn't installed
        app.run(host=FLASK_HOST, port=FLASK_PORT)
