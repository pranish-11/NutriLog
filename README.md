# NutriLog

A full-stack calorie and food diary. Search real foods from the USDA database, log them by meal and day, and track daily calories and macros against a target.

## Features

- Add, edit, and delete food logs (stored in MongoDB Atlas)
- Live calorie preview while you type the quantity
- Food search powered by USDA FoodData Central — proxied through the server so the API key never reaches the browser
- Week strip to pick a day; dashboard shows totals for that day only
- Editing a quantity rescales calories and macros automatically

## Tech Stack

- **Frontend:** React 19 + Vite
- **Backend:** Node.js + Express (routes → controller → schema)
- **Database:** MongoDB Atlas with Mongoose
- **External API:** USDA FoodData Central
- **Deploy:** AWS EC2 (CloudFormation) + GitHub Actions + nginx + systemd

## Project Structure

```
NutriLog/
├── client/                        # React app (frontend)
│   ├── vite.config.js             # dev proxy: /api -> localhost:3001
│   └── src/
│       ├── App.jsx                # state hub: entries, selected day, screen
│       ├── App.css                # styling
│       └── components/
│           ├── Dashboard.jsx      # daily totals vs target
│           ├── LogList.jsx        # entries grouped by meal
│           ├── LogEntry.jsx       # single row: edit / delete
│           └── AddFood.jsx        # search, pick, quantity, save
├── server/                        # Express API (backend, port 3001)
│   ├── index.js                   # glue: load env, connect DB, mount routers, listen
│   ├── ConnectDB.js               # mongoose.connect(MONGO_URI)
│   ├── .env                       # MONGO_URI + USDA_KEY (git-ignored)
│   ├── schema/
│   │   └── Entry.js               # entry schema + model
│   ├── controller/
│   │   ├── entryController.js     # list / create / update / remove
│   │   └── usdaController.js      # USDA food search proxy
│   └── routes/
│       ├── entryRouter.js         # /api/entries (GET, POST, PUT, DELETE)
│       └── foodRouter.js          # /api/foods (GET)
├── infra/
│   └── ec2-instance.yaml          # CloudFormation: EC2 + security group (22, 80)
├── deploy/
│   ├── nginx.conf                 # serves React build, proxies /api -> :3001
│   └── nutrilog.service           # systemd unit: runs API 24/7
└── .github/
    └── workflows/
        └── deploy.yml             # CI/CD: build + deploy on push
```
        
## Run Locally

You need Node 18+ and two terminals.

**Terminal 1 — server** (create `server/.env` first with `MONGO_URI` and `USDA_KEY`):

```bash
cd server
npm install
node index.js
```

Expected output:

```
connected to MongoDB
API running on http://localhost:3001
```

**Terminal 2 — client:**

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

The Vite dev server proxies `/api` to `http://localhost:3001`, so you don't need to configure anything — both terminals must stay running while you use the app.
cd server
npm install
node index.js        # or: npm run dev (auto-restart on save)
