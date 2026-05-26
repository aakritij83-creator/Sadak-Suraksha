# 🛣️ Pothole Detection & Repair System

A full-stack web application for detecting, reporting, and managing road potholes using React, Node.js + PostGIS, and a Python AI microservice (YOLOv8).

## 📁 Project Structure
- `/frontend`: React application (Vite, TailwindCSS, React Leaflet).
- `/backend`: Node.js Express API with PostgreSQL (PostGIS) connection and Nodemailer.
- `/ai-service`: Python Flask application for YOLOv8 image processing.
- `docker-compose.yml`: Local database orchestration.

## 🚀 Setup Instructions

### 1. Database (Docker)
Ensure Docker is installed on your system. From the root directory, run:
```bash
docker-compose up -d
```
This starts a PostgreSQL database with the PostGIS extension on port 5432. The `backend/db/init.sql` script is automatically executed on first run to structure the tables.

### 2. Backend Setup
Requires Node.js installed.
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
*Server runs on `http://localhost:5000`.*

### 3. Frontend Setup
Requires Node.js.
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
*App runs on `http://localhost:5173`.*

### 4. AI Microservice Setup
Requires Python 3.8+.
```bash
cd ai-service
pip install -r requirements.txt
python app.py
```
*Service runs on `http://localhost:5001`.*

## 📚 API Documentation (Backend)

* **Health**: `GET /health` - Returns server status.
* **Complaints API**:
  * `GET /complaints` - Get all complaints, sorted by calculated priority score.
  * `GET /complaints/stats` - Get summary statistics for the public dashboard.
  * `POST /complaints` - Submit a new complaint (supports multipart/form-data with `image` file, `latitude`, `longitude`, `description`, `severity`, `userId`). Includes 20m spatial duplicate detection.
  * `PATCH /complaints/:id/status` - Update status (Pending, In Progress, Fixed).
  * `POST /complaints/:id/upvote` - Upvote a complaint.
