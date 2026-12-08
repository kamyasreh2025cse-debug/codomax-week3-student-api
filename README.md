# Codomax Week 3 – Student Management REST API

A beginner-friendly REST API built with Node.js, Express.js and MySQL.

## 1. Requirements

- Node.js and npm
- MySQL Server 8.0
- MySQL Workbench (optional, for running SQL commands)
- Postman (for API testing)

## 2. Database setup

The `database.sql` file creates the `codomax_student_db` database and `students` table.

You have already created these in MySQL Workbench. You do not need to create them again. If setting up on another computer, open `database.sql` in MySQL Workbench and execute it.

## 3. Configure the database connection

1. In this project folder, make a copy of `.env.example`.
2. Rename the copy to `.env` (the filename must be exactly `.env`, not `.env.txt`).
3. Open `.env` and replace `YOUR_MYSQL_PASSWORD` with your own MySQL password.
4. Keep your `.env` file private. Do not upload it to GitHub or share your password.

Example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=codomax_student_db
DB_PORT=3306
PORT=5000
```

If your MySQL root account has no password, leave `DB_PASSWORD=` empty.

## 4. Install packages

Open a terminal in this project folder and run:

```bash
npm install
```

On Windows PowerShell, if `npm` is blocked, use:

```powershell
npm.cmd install
```

## 5. Start the API

```bash
npm run dev
```

On Windows PowerShell:

```powershell
npm.cmd run dev
```

You should see:

```text
Connected to MySQL database.
Server is running at http://localhost:5000
```

Open `http://localhost:5000` in a browser. You should see a JSON message confirming the API and database connection.

## 6. API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/1` | Retrieve student with ID 1 |
| POST | `/api/students` | Register a student |
| PUT | `/api/students/1` | Update student with ID 1 |
| DELETE | `/api/students/1` | Delete student with ID 1 |

### POST example body

Choose **Body → raw → JSON** in Postman:

```json
{
  "name": "Arun Kumar",
  "roll_no": "CSE001",
  "department": "CSE",
  "email": "arun@example.com"
}
```

Use the same JSON structure for PUT, with the ID of an existing student in the URL.

## 7. Test in Postman

1. Start the server first.
2. Create a new request in Postman.
3. Select the HTTP method and enter the endpoint.
4. For POST and PUT, choose Body → raw → JSON and enter the example JSON.
5. Click Send and inspect the response.

Test POST first, then GET, PUT, GET again, and finally DELETE.

## 8. Important

- The `.env` file contains your local database password and is excluded from Git by `.gitignore`.
- Do not upload `node_modules` to GitHub.
- This project is a backend API. It does not include a frontend website.
