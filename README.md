# URL Shortener

![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Node.js](https://img.shields.io/badge/node.js-%236DA55F.svg?style=for-the-badge&logo=node.js&logoColor=white)

## About the Project

A backend service for URL shortening and redirection, built with Node.js, TypeScript, Express.js, and MongoDB.

The application allows users to submit long URLs and generate unique short links that redirect to their original destinations.

## Features

- Create short URLs from original URLs.
- Generate unique short codes.
- Retrieve existing short URLs to avoid unnecessary duplicates.
- Redirect users to the original URL.
- MongoDB integration for persistent data storage.
- API documentation with Swagger.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** MongoDB
- **Containerization:** Docker and Docker Compose
- **API Documentation:** Swagger
- **Testing:** Vitest

## Requirements

- Node.js >= 24.14.0 (for local execution)
- npm
- Docker
- Docker Compose

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rodrigo150500/URL_Shortener.git

cd URL_Shortener
```

### 2. Configure environment variables

Create a `.env` file in the project root directory.

Use the provided environment example file as a reference.

Make sure to configure the MongoDB credentials and connection settings.

---

## Running with Docker Compose (Recommended)

Docker Compose allows you to start the API and MongoDB database together, without manually creating and configuring each container.

### 1. Build and start the containers

From the project root directory, run:

```bash
docker compose up -d --build
```

This command will:

- Build the API image using the Dockerfile.
- Start the MongoDB container.
- Start the API container.
- Create the required Docker network automatically.
- Create a persistent volume for MongoDB data.

### 2. Check the containers

To check whether the containers are running:

```bash
docker compose ps
```

### 3. Check application logs

To follow the API logs:

```bash
docker compose logs -f api
```

To follow MongoDB logs:

```bash
docker compose logs -f mongodb
```

### 4. Access the application

Once the containers are running, the API will be available at:

```text
http://localhost:3450
```

Swagger documentation:

```text
http://localhost:3450/docs
```

### 5. Stop the containers

To stop and remove the containers and the Compose network:

```bash
docker compose down
```

**Note:** MongoDB data is stored in a Docker volume, so stopping or removing the containers will not delete the database.

To remove the containers and the persistent volume as well:

```bash
docker compose down -v
```

**Warning:** The `-v` option deletes the MongoDB volume and its stored data.

---

## Running Manually

Alternatively, you can run the API and MongoDB separately.

### 1. Install dependencies

```bash
npm install
```

### 2. Start MongoDB using Docker

Run the following command to create a MongoDB container with persistent storage:

```bash
docker run -d \
  --name url-shortener-mongodb \
  -p 3500:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=<username> \
  -e MONGO_INITDB_ROOT_PASSWORD=<password> \
  -v mongodb_data:/data/db \
  mongo:8.0.13
```

**Important:** The MongoDB username and password must match the credentials configured in your `.env` file.

### 3. Start the application

```bash
npm run start
```

The server will start using the configured environment variables.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/shorten` | Creates a short URL. |
| GET | `/api/{shortcode}` | Redirects to the original URL. |

## API Documentation

Swagger documentation is available at:

```text
GET /docs
```

Access the documentation through your browser after starting the application:

```text
http://localhost:3450/docs
```

## Running Tests

To execute the test suite:

```bash
npm test
```

Check the available npm scripts in `package.json` for additional testing options.