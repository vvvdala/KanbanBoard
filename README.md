# KanbanBoard
 
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![MobX](https://img.shields.io/badge/MobX-6-FF7A00)
![Express](https://img.shields.io/badge/Express-5-black?logo=express)
![Socket.io](https://img.shields.io/badge/Socket.io-4-black?logo=socket.io)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-blue?logo=postgresql)
![Status](https://img.shields.io/badge/Status-Active-success)

A real-time collaborative Kanban board with drag & drop, live synchronization between users, labels, assignees, and invite links.

## Screenshots
 
![Login Page](./docs/LoginPage.png)
![Main Page](./docs/MainPage.png)
![Board Page](./docs/BoardPage.png)

<details>
  <summary><h3>More screenshots</h3></summary>
  <h4>Real-time sync</h4>
  <img src="./docs/RealTimeExample.gif" width="800">

  <h4>Create Card</h4>
  <img src="./docs/CreateCard.png" width="800">
 
  <h4>Create Column</h4>
  <img src="./docs/CreateColumn.png" width="800">
 
  <h4>Labels</h4>
  <img src="./docs/Labels.png" width="800">
 
  <h4>Invite Page</h4>
  <img src="./docs/InvitePage.png" width="800">
 
  <h4>Profile Page</h4>
  <img src="./docs/ProfilePage.png" width="800">

</details>


## Features
 
- Drag & drop cards between columns with real-time sync via WebSocket
- Multiple boards per user
- Invite members to a board via link
- Card labels, assignees and due dates
- JWT authentication with refresh tokens
- Optimistic UI updates
## Tech Stack
 
### Frontend
 
- **Framework:** React 19 + Vite
- **State Management:** MobX + mobx-react-lite
- **Routing:** React Router v7
- **Drag & Drop:** @dnd-kit/core, @dnd-kit/sortable
- **Real-time:** Socket.io client
- **Styling:** CSS Modules
- **UI:** React Toastify, React Select
- **HTTP:** Axios
### Backend
 
- **Runtime:** Node.js
- **Framework:** Express 5
- **ORM:** Objection.js (Knex)
- **Database:** PostgreSQL
- **Real-time:** Socket.io
- **Auth:** JWT (access + refresh tokens)
- **Other:** bcrypt, fractional-indexing, slugify

## Project Structure
 
```
KanbanBoard/
├── client/                  # React frontend
│   └── src/
│       ├── components/      # UI components
│       ├── hooks/           # useBoard (socket hook)
│       ├── pages/           # auth, dashboard, board, invite
│       ├── services/        # API calls
│       ├── store/           # MobX stores
│       └── utils/           # boardState helpers
└── server/                  # Express backend
    ├── controllers/
    ├── service/
    ├── db/
    │   └── repository.js
    ├── models/              # Objection.js models
    ├── migrations/          # Knex migrations
    ├── router/
    ├── socket/
    │   └── handlers.js      # Socket.io events
    └── middlewares/
```

## Getting Started
 
### Prerequisites
 
- Node.js 18+
- PostgreSQL

### Installation

```bash
git clone https://github.com/vvvdala/KanbanBoard.git
cd KanbanBoard
```

### Environment variables
 
Create a `.env` file in the `server/` directory:
 
```ini
PORT=5000
CLIENT_URL=http://localhost:5173
 
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_name
DB_USER=postgres
DB_PASSWORD=your_password
 
JWT_ACCESS_SECRET=your_access_secret_jwt
JWT_REFRESH_SECRET=your_refresh_secret_jwt
```
 
Create a `.env` file in the `client/` directory:
 
```ini
VITE_API_URL=http://localhost:5000
```

### Installation & Run
#### Server
 
```bash
cd server
npm install
npx knex migrate:latest   # run migrations
npm run dev
```
 
#### Client
 
```bash
cd client
npm install
npm run dev
```

## API Overview
 
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/registration` | Register |
| POST | `/api/login` | Login |
| GET | `/api/refresh` | Refresh token |
| POST | `/api/logout` | Logout |
| GET | `/api/boards` | Get user boards |
| POST | `/api/boards` | Create board |
| GET | `/api/boards/:id` | Get board with columns & cards |
| POST | `/api/columns` | Create column |
| POST | `/api/cards` | Create card |
| PATCH | `/api/cards/:id` | Update card |
| DELETE | `/api/cards/:id` | Delete card |
| POST | `/api/boards/:id/invite-link` | Generate invite link |
| GET | `/api/invite/:token` | Accept invite |
 
## Socket Events
 
| Event | Direction | Description |
|-------|-----------|-------------|
| `board:join` | client => server | Join board room |
| `card:move` | client => server | Move card |
| `card:moved` | server => client | Card moved by another user |
| `card:created` | client => server | Notify card created |
| `card:deleted` | client => server | Notify card deleted |
| `card:error` | server => client | Error during move |


## Workflow: Card move (real-time sync)
 
```mermaid
sequenceDiagram
    actor A as Client A
    participant S as Express + Socket.io
    participant DB as PostgreSQL
    actor B as Client B
 
    A->>A: Optimistic update (UI instantly)
    A->>S: emit card:move { cardId, toColumnId, position }
    S->>DB: UPDATE cards SET column_id, position
    S-->>A: emit card:move:ack { success: true }
    S-->>B: emit card:moved { cardId, toColumnId, position }
    B->>B: Update UI
```
 
## Workflow: Invite flow
 
```mermaid
sequenceDiagram
    actor Owner
    actor Guest
    participant S as Express
    participant DB as PostgreSQL
 
    Owner->>S: POST /api/boards/:id/invite-link
    S->>DB: INSERT board_invites (token, expires_at)
    S-->>Owner: Returns invite link with token
 
    Owner->>Guest: Shares link /invite/:token
 
    Guest->>S: GET /invite/:token
    S->>DB: SELECT board_invites WHERE token = ?
    S->>DB: INSERT board_members (user_id, board_id, role)
    S-->>Guest: Returns board data
    Guest->>Guest: Redirect to board
```
