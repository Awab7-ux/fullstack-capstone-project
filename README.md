# GiftLink

GiftLink helps neighbors give away useful household items and find things they need. The project is a React single-page application backed by an Express API and MongoDB.

## Architecture

- `giftlink-frontend/`: React 18 application using React Router.
- `giftlink-backend/`: Express API, authentication, and MongoDB access.
- `.github/workflows/ci-cd.yml`: backend tests, frontend build, and Docker image builds.

## Run locally

1. Install Node.js 18+ and run MongoDB locally or create a MongoDB Atlas database.
2. In `giftlink-backend`, copy `.env.example` to `.env` and set `MONGO_URL` to your MongoDB connection URL and `JWT_SECRET` to a private random value. `.env` is ignored by Git.
3. From `giftlink-backend`, install dependencies and start the API:

   ```sh
   npm install
   npm start
   ```

   The API listens on port 3060 by default. Import the sample gifts in a second terminal:

   ```sh
   cd giftlink-backend
   node util/import-mongo/index.js
   ```

4. In `giftlink-frontend`, install dependencies and start the React app:

   ```sh
   npm install
   npm start
   ```

   The frontend uses `http://localhost:3060` by default. Set `REACT_APP_BACKEND_URL` if the API is hosted elsewhere.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/gifts` | List gifts |
| GET | `/api/gifts/:id` | Get a gift by its string ID |
| GET | `/api/search?name=&category=&condition=&age_years=` | Filter gifts |
| POST | `/api/auth/register` | Register and receive an auth token |
| POST | `/api/auth/login` | Sign in and receive an auth token |
| PUT | `/api/auth/update` | Update the authenticated user's name |

## Docker

Build and run each service from the repository root:

```sh
docker build -t giftlink-backend ./giftlink-backend
docker run --env-file giftlink-backend/.env -p 3060:3060 giftlink-backend

docker build -t giftlink-frontend ./giftlink-frontend
docker run -p 8080:80 giftlink-frontend
```

Configure the frontend build with `REACT_APP_BACKEND_URL` when deploying to a non-local API.

## CI/CD

GitHub Actions runs on pushes and pull requests targeting `main`. It installs and tests the backend, builds the frontend, and builds both Docker images. Tests do not require a live MongoDB instance.

## User stories

See [user-story.md](./user-story.md) for the story template and GiftLink backlog.
