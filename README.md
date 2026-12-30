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
- **Containerization:** Docker
- **API Documentation:** Swagger
- **Testing:** Vitest

## Requirements

- Node.js >= 24.14.0
- npm
- Docker (required if running MongoDB locally through a container)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Rodrigo150500/URL_Shortener.git

cd URL_Shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

Use the provided environment example file as a reference.

Make sure to configure the MongoDB credentials and connection settings.

### 4. Start MongoDB using Docker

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

### 5. Start the application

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