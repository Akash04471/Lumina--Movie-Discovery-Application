# Lumina - Movie Explorer

A fullstack application for exploring and saving favorite movies.

## Tech Stack
- **Frontend**: React + TypeScript + Vite + Tailwind CSS + React Router + Framer Motion
- **Backend**: Node.js + Express + TypeScript + SQLite (better-sqlite3)

## Running Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- Get a TMDb API Key from [The Movie Database (TMDb)](https://developer.themoviedb.org/docs)

### Setup

1. **Clone the repository** (if not already done).

2. **Environment Variables**:
   Copy the `.env.example` file in the root to `.env` and add your TMDb API key.
   ```bash
   cp .env.example .env
   ```

3. **Install Dependencies**:
   Open two terminal windows/tabs, one for the frontend and one for the backend.

   **Backend (Server)**:
   ```bash
   cd server
   npm install
   ```

   **Frontend (Client)**:
   ```bash
   cd client
   npm install
   ```

### Running

1. **Start the Backend Server**:
   ```bash
   cd server
   npm run dev
   ```
   The backend runs on `http://localhost:3000`. It will auto-create the SQLite database on start.

2. **Start the Frontend Client**:
   ```bash
   cd client
   npm run dev
   ```
   The frontend runs on `http://localhost:5173`.

## Architecture
The client is a React Single Page Application (SPA).
The backend is an Express server that proxies TMDb API requests so your API key remains hidden from the browser. It also serves as a backend to store your favorite movies using a local SQLite database.
