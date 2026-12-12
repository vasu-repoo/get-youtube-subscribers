# Get YouTube Subscribers Backend

A Node.js, Express, and MongoDB backend service exposing subscriber records and channel subscriptions via REST APIs.

## Project Structure

- `src/index.js` — Connects to MongoDB (`mongodb://localhost/subscribers`) and starts the server on port `3000`.
- `src/app.js` — Handles request and response routing for `/subscribers` endpoints.
- `src/models/subscribers.js` — Mongoose schema and model for `Subscriber`.
- `src/createDatabase.js` — Seeds the local `subscribers` database with initial data.
- `src/data.js` — Sample subscriber records used during seeding.

## Local Setup & Run

1. Install dependencies:
   ```bash
   npm install
