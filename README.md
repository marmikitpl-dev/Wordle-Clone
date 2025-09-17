# Wordl-Clone

A simple Wordle-style game with a React (Vite) frontend and an Express backend.

## Prerequisites
- Node.js 18+
- Yarn (recommended) or npm/pnpm

## Getting Started

### 1) Install dependencies
From the project root, install for both workspaces:

```bash
# from project root
yarn install
```

### 2) Run the apps
- Single command from the root (dev both client and server):
```bash
yarn dev
```
- Or individually:
  - Backend (from `server/`):
    ```bash
    yarn dev
    ```
  - Frontend (from `client/`):
    ```bash
    yarn dev
    ```

Backend runs on `http://localhost:5000` by default. Frontend runs on the port Vite prints (commonly `5173`). The Vite dev server proxies `/api` to the backend.

## Environment Variables
Create `server/.env` if needed:
```
PORT=5000
```
You can also add other keys as your backend grows.

## Project Structure
```
/ Wordl-Clone
  / client    # React + Vite app
  / server    # Express API
```

## Scripts
- Root: `yarn dev` (runs client and server), `yarn build` (client build), `yarn start` (server start)
- Client: `yarn dev`, `yarn build`, `yarn preview`, `yarn lint`
- Server: `yarn dev`, `yarn start`

## License
MIT © Marmik Soni
