# Phase 1: Backend Setup

## Prerequisites
1. Install [Node.js](https://nodejs.org/) (v16 or higher).
2. Install [Docker](https://www.docker.com/) for PostgreSQL + PostGIS database.

## Setup Instructions
1. Navigate to the root directory and start the database:
   ```bash
   docker-compose up -d
   ```
2. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Express server:
   ```bash
   npm run dev
   ```
The `/health` endpoint will be available at `http://localhost:5000/health`.
