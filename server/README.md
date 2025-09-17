# Server (backend) - Wordl-Clone

Minimal Express backend for the Wordl-Clone project.

## Install

From the `server/` folder run:

```
yarn
```

## Run

Start in production:

```
yarn start
```

Start in development (requires `nodemon`):

```
yarn dev
```

The server exposes a health-check at `/api/health` and a sample `/api/articles` route.

## Environment
Create a `.env` file in this folder (see example values below):
```
PORT=5000
```
If present, the server will use `PORT` from the environment, otherwise it defaults to `5000`.
