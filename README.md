# Node client and server

- `server/`: Express API. The database is the JSON files in `server/data/`.
- `client/`: Express server that serves the web page calling the API.

## Run (two terminals)

    cd server
    npm install
    npm start        # http://localhost:5000

    cd client
    npm install
    npm start        # http://localhost:8080

Demo login (local development only): username `admin`, password `admin123`.

## Environment variables

Each folder has its own `.env` (ignored by git) and `.env.example` (safe to commit).
On a fresh clone, copy `.env.example` to `.env` and set `JWT_SECRET`.

| Folder | Variable | Meaning |
| --- | --- | --- |
| server | `NODE_ENV` | Environment name shown by health |
| server | `PORT` | API port |
| server | `JWT_SECRET` | Key that signs login tokens (required) |
| server | `JWT_EXPIRES_IN` | Token lifetime, e.g. `1h` |
| server | `CORS_ORIGIN` | Allowed client URLs, comma separated (required) |
| server | `DATA_DIR` | Folder holding the JSON data |
| client | `PORT` | Web page port |
| client | `API_URL` | API address as seen by the browser (required) |

## API

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| GET | `/api/health` | none | Service status |
| POST | `/api/auth/login` | none | Body `{ "username", "password" }`, returns a token |
| GET | `/api/data` | `Authorization: Bearer <token>` | Items from `data/items.json` |
