USER DOCUMENTATION

# Setup Instructions

# Clone the repository
    git clone <repository-url>
    cd <repository-folder>

# Backend Setup

    Navigate to backend folder
    Install dependencies
    pip install -r requirements.txt
    Configure environment variables or .env file if applicable.
    Run backend server
    python app.py
    Backend API runs on http://localhost:5000

# Frontend Setup

    Navigate to frontend folder
    Install dependencies
    npm install
    Run frontend app
    npm start
    React app runs on http://localhost:3000

# Using the App
On the main interface, enter your RTSP stream URL in the video player section to start streaming.
Overlays can be added, edited, and deleted using the overlay management panel.
Select an overlay from the list to edit or delete it.
Use the overlay editor form to update position (x, y), size, content, and type.
Changes are saved to the backend automatically.
You can clear all overlays or reset to sample overlays using the provided controls.

# Notes
Ensure your RTSP URL is accessible and valid for streaming.
The overlay positions and sizes are relative to the video player canvas.
Refresh the page if overlays do not load or show inconsistencies.