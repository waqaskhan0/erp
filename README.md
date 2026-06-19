# Lumen ERP

Full-stack ERP application with a React/Vite frontend, an Express API, and a MySQL database schema.

## Project Structure

```text
.
|-- backend/
|   |-- database/
|   |   `-- schema.sql
|   |-- src/
|   |   `-- server.js
|   |-- .env.example
|   |-- package-lock.json
|   `-- package.json
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   `-- main.jsx
|   |-- index.html
|   |-- package-lock.json
|   `-- package.json
|-- docs/
|   |-- archives/
|   `-- screenshots/
|-- .editorconfig
|-- .gitignore
|-- package.json
`-- README.md
```

## Requirements

- Node.js 18 or newer
- npm
- MySQL 8 or compatible

## Setup

Install dependencies for both apps:

```bash
npm run install:all
```

Create the backend environment file:

```bash
cp backend/.env.example backend/.env
```

Update `backend/.env` with your local MySQL credentials.

Create and seed the database schema:

```bash
mysql -u root -p < backend/database/schema.sql
```

## Development

Run the backend API:

```bash
npm run dev:backend
```

Run the frontend app in a second terminal:

```bash
npm run dev:frontend
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:4000`

## Repository Notes

- `node_modules/`, build output, local `.env` files, and archives are ignored by Git.
- UI screenshots are organized under `docs/screenshots/` by module.
- The original archive is kept locally under `docs/archives/` and ignored by Git.