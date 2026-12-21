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

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Login |
| `dashboard.html` | Health check and item summary |
| `items.html` | List, search, add and delete items |
| `item.html?id=1` | View and edit one item |
| `profile.html` | Logged-in user and session expiry |

## API

All routes except health and login need `Authorization: Bearer <token>`.

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Service status |
| POST | `/api/auth/login` | Body `{ "username", "password" }`, returns a token |
| GET | `/api/auth/me` | Logged-in user |
| GET | `/api/stats` | Item totals and counts per category |
| GET | `/api/data?search=` | List items |
| GET | `/api/data/:id` | One item |
| POST | `/api/data` | Add item, body `{ "name", "category", "price" }` |
| PUT | `/api/data/:id` | Replace item, same body |
| DELETE | `/api/data/:id` | Delete item |
