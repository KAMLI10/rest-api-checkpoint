# Checkpoint: REST API

A REST API to manage users with Express and Mongoose.

| Method | Route | Action |
|---|---|---|
| GET | `/users` | Return all users |
| POST | `/users` | Add a new user |
| PUT | `/users/:id` | Edit a user by id |
| DELETE | `/users/:id` | Remove a user by id |

## Structure

```
config/.env        private, not on GitHub (see .env.example)
models/User.js     Mongoose schema and model
server.js          server, database connection and routes
```

## Run

1. `npm install`
2. Copy `config/.env.example` to `config/.env` and set `MONGO_URI` (local or Atlas).
3. `npm start`

## Test with Postman

Import `postman_collection.json` in Postman and run the collection. It tests every route and two error cases.
