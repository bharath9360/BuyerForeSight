# User Management API

A robust REST API for user management built with Node.js, Express, Sequelize, and SQLite.

## Project Structure

This project follows a Controller-Service-Repository pattern for a clear separation of concerns:
- \`src/controllers\`: Handle HTTP requests and responses.
- \`src/services\`: Contain business logic and validation rules outside of request context.
- \`src/repositories\`: Handle direct database operations and queries.
- \`src/models\`: Database schemas defined with Sequelize.
- \`src/middlewares\`: Process requests before they hit controllers (Validation, Error Handling).

## Requirements
- Node.js (v14 or higher)
- NPM

## Installation

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Ensure your \`.env\` file is set (created by default):
   \`\`\`env
   PORT=3000
   DB_FILE=./database.sqlite
   \`\`\`

## Usage

Start the server:
\`\`\`bash
node src/server.js
\`\`\`

The server will run on \`http://localhost:3000\` by default. The database will automatically be created and synced upon starting.

## API Endpoints

### 1. Identify Users
- **GET /users**
  - **Query Params**:
    - \`search\`: Filter by name or email.
    - \`sortBy\`: Field to sort by (e.g. \`name\`, \`createdAt\`).
    - \`order\`: Sort direction (\`ASC\` or \`DESC\`).
  - **Example**: \`GET /users?search=john&sortBy=name&order=ASC\`

### 2. Fetch User by ID
- **GET /users/:id**
  - Returns user details or 404 if not found.

### 3. Create User
- **POST /users**
  - **Body**: 
    \`\`\`json
    {
      "name": "John Doe",
      "email": "john@example.com",
      "role": "Admin" // Optional: 'Admin', 'User', or 'Moderator'
    }
    \`\`\`

### 4. Update User
- **PUT /users/:id**
  - **Body**: Any subset of \`name\`, \`email\`, or \`role\`.

### 5. Delete User
- **DELETE /users/:id**
  - Soft delete by default.
  - Append \`?hard=true\` to permanently delete.
