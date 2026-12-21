
# Basic REST API with CRUD Operations

## Internship Task 01
Backend Web Development

## Project Description
A User Management REST API developed using Node.js
and Express.js. It supports CRUD operations using
in-memory storage.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman
- UUID

## Features
- Create new users
- Retrieve all users
- Retrieve a single user
- Update user details
- Delete users
- Email validation
- Age validation
- Error handling
- Unique UUID generation

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /users | Create user |
| GET | /users | Get all users |
| GET | /users/:id | Get single user |
| PUT | /users/:id | Update user |
| DELETE | /users/:id | Delete user |

## Installation

npm install

## Run the Application

node server.js

## Server URL

http://localhost:3000

## Testing
The API was tested using Postman.

## Limitation
Data is stored in memory and is lost when
the server restarts.

## Developer
Jeevarathinam P
