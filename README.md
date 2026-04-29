# Auth Service

Authentication service for the Airline Management project. This service handles user signup, signin, token validation, and admin-role checks.

## Features

- User registration with hashed passwords
- User signin with JWT token generation
- Token validation through `isAuthenticated`
- Admin-role verification through `isAdmin`
- Sequelize-based MySQL integration

## Tech Stack

- Node.js
- Express.js
- MySQL
- Sequelize
- JWT
- bcrypt

## Project Structure

```text
src/
  config/
  controllers/
  middlewares/
  migrations/
  models/
  repository/
  routes/
  seeders/
  services/
  utils/
```

## Prerequisites

Make sure these are installed on your machine:

- Node.js
- npm
- MySQL

## Installation

Install project dependencies:

```bash
npm install
```

## Environment Setup

Create a `.env` file in the project root. You can copy `.env.example` and update the values:

```env
PORT=3000
JWT_KEY=your_jwt_secret_key
DB_SYNC=false
```

### Notes

- `PORT` is the port on which the service runs.
- `JWT_KEY` is used to sign and verify JWT tokens.
- `DB_SYNC` is optional. If set to `true`, Sequelize will sync models on server start.

## Database Configuration

This project expects a Sequelize config file at `src/config/config.json`.

Create `src/config/config.json` with your MySQL credentials:

```json
{
  "development": {
    "username": "root",
    "password": "your_mysql_password",
    "database": "auth_service_db",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": "your_mysql_password",
    "database": "auth_service_test_db",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": "your_mysql_password",
    "database": "auth_service_prod_db",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

## Run Migrations and Seeders

Create database tables:

```bash
npx sequelize-cli db:migrate
```

Insert default roles:

```bash
npx sequelize-cli db:seed:all
```

Seeded roles:

- `ADMIN`
- `CUSTOMER`
- `AIRLINE_BUSINESS`

## How to Start the App

Start the service with:

```bash
npm start
```

Current start script:

```bash
npx nodemon src/index.js
```

When the server starts successfully, it listens on:

```text
http://localhost:3000
```

If you change `PORT` in `.env`, use that port instead.

## API Base URL

```text
/api/v1
```

## Available Endpoints

### 1. Signup

- Method: `POST`
- Route: `/api/v1/signup`

Request body:

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

### 2. Signin

- Method: `POST`
- Route: `/api/v1/signin`

Request body:

```json
{
  "email": "user@example.com",
  "password": "123456"
}
```

Response returns a JWT token on success.

### 3. Check Authentication

- Method: `GET`
- Route: `/api/v1/isAuthenticated`
- Header: `x-access-token: <your_jwt_token>`

### 4. Check Admin Access

- Method: `GET`
- Route: `/api/v1/isAdmin`

Request body:

```json
{
  "id": 1
}
```

## Development Notes

- Passwords are hashed before saving to the database.
- `isAdmin` depends on role data being seeded into the database.
- `config.json` is ignored by git, so each developer needs to create it locally.
