# React + Flask Overlay Project

## Overview
This project is a complete overlay management application built with a React frontend and a Flask backend. It supports streaming RTSP video, displaying, adding, editing, and deleting overlays (text, images, videos) on the stream in real-time.

## Features
- Responsive React UI for managing overlays
- RTSP video streaming via canvas
- CRUD operations for overlays with backend API
- Overlay list with selection, editing, and deletion
- Backend API implemented in Flask with MongoDB storage
- Clear and seed overlay data via API for testing
- Full styling and responsive design for desktop and mobile

## Getting Started

### Prerequisites
- Node.js and npm installed
- Python 3.x installed
- MongoDB instance running (local or cloud)
- Git installed

### Installation

#### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
```
- Runs backend API on `http://localhost:5000`

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```
- Runs React app on `http://localhost:3000`

### Usage

- Open React app in the browser
- Enter a valid RTSP URL to start video streaming
- Use the overlay list to add, update, select, or delete overlays
- Changes are saved to the backend in real-time via API
- Clear or reset overlays using buttons

### API Documentation
Refer to the [API Documentation](./API_DOCUMENTATION.md) for details on the REST endpoints to interact with overlays.

### Folder Structure
```
/backend       # Flask backend source
/frontend      # React frontend source
/API_DOCUMENTATION.md # API docs
/USER_DOCUMENTATION.md # User guide
/README.md     # This file
```

### Deployment
- Backend can be deployed to platforms like Render or Heroku
- Frontend can be deployed to Netlify, Vercel, or the same platform as backend as static assets
- Ensure CORS is configured correctly for frontend-backend communication in production

### Author
Prasannakumar - bogachandrapu.@gmail.com

