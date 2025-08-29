#!/usr/bin/env python3
"""
TechInsight Blog - Startup Script
Phase 3 Assignment

This script provides an easy way to start the Flask blog application
with proper error handling and user-friendly messages.
"""

import sys
import os
import subprocess
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible."""
    if sys.version_info < (3, 8):
        print("❌ Error: Python 3.8 or higher is required.")
        print(f"   Current version: {sys.version}")
        return False
    return True

def check_dependencies():
    """Check if required dependencies are installed."""
    try:
        import flask
        print(f"✅ Flask {flask.__version__} is installed")
        return True
    except ImportError:
        print("❌ Flask is not installed.")
        print("   Run: pip install -r requirements.txt")
        return False

def install_dependencies():
    """Install dependencies from requirements.txt."""
    print("📦 Installing dependencies...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Dependencies installed successfully!")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to install dependencies.")
        return False

def start_application():
    """Start the Flask application."""
    print("🚀 Starting TechInsight Blog...")
    print("📊 Analytics tracking enabled")
    print("🔍 Search functionality available")
    print("📧 Newsletter signup ready")
    print("⚡ Performance monitoring active")
    print("\n🌐 Open your browser to: http://localhost:5000")
    print("   Press Ctrl+C to stop the server\n")
    
    try:
        from app import app
        app.run(debug=True, host='0.0.0.0', port=5000)
    except ImportError as e:
        print(f"❌ Error importing app: {e}")
        return False
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
        return True
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        return False

def main():
    """Main function to run the startup sequence."""
    print("=" * 50)
    print("🎯 TechInsight Blog - Phase 3 Assignment")
    print("   Python Flask Implementation")
    print("=" * 50)
    
    # Check Python version
    if not check_python_version():
        sys.exit(1)
    
    # Check if we're in the right directory
    if not Path("app.py").exists():
        print("❌ Error: app.py not found in current directory")
        print("   Make sure you're in the project root directory")
        sys.exit(1)
    
    # Check dependencies
    if not check_dependencies():
        response = input("Would you like to install dependencies now? (y/n): ")
        if response.lower() in ['y', 'yes']:
            if not install_dependencies():
                sys.exit(1)
        else:
            print("Please install dependencies manually: pip install -r requirements.txt")
            sys.exit(1)
    
    # Start the application
    start_application()

if __name__ == "__main__":
    main()