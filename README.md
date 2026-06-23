# Project & Task Manager API

A RESTful API for managing projects and tasks, built with Node.js (ES6), Express, MongoDB, and Mongoose. Includes JWT authentication and Joi input validation.

---

## Tech Stack

| Category       | Technology         |
|----------------|--------------------|
| Runtime        | Node.js v18+ (ES6) |
| Framework      | Express.js         |
| Database       | MongoDB + Mongoose |
| Authentication | JWT                |
| Validation     | Joi                |
| Password Hash  | bcrypt             |

---

## Folder Structure

```
project/
├── config/
│   └── database.js              # MongoDB connection
├── DB/
│   ├── model/
│   │   ├── user.model.js
│   │   ├── project.model.js
│   │   └── task.model.js
│   └── seed.js                  # Sample data
├── middlewares/
│   ├── auth.middleware.js       # JWT verification
│   └── validate.middleware.js   # Joi schemas + validator
├── src/
│   ├── app.router.js            # Main router
│   └── modules/
│       ├── auth/
│       │   ├── auth.router.js
│       │   └── controller/auth.js
│       ├── product/
│       │   ├── product.router.js
│       │   └── controller/product.js
│       └── user/
│           ├── user.router.js
│           └── controller/user.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

---

## Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/project-task-manager.git
cd project-task-manager
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
```
Edit `.env`:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/project_manager
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

### 4. Run seed data (optional)
```bash
npm run seed
```
Login with: `ahmed@example.com` / `password123`

### 5. Start the server
```bash
npm run dev    # development
npm start      # production
```

---

## API Endpoints

### Auth
| Method | Endpoint       | Description       | Auth |
|--------|----------------|-------------------|------|
| POST   | /auth/register | Register new user | No   |
| POST   | /auth/login    | Login, get token  | No   |

### Projects
| Method | Endpoint        | Description         | Auth |
|--------|-----------------|---------------------|------|
| GET    | /projects       | Get all my projects | Yes  |
| GET    | /projects/:id   | Get one project     | Yes  |
| POST   | /projects       | Create project      | Yes  |
| PUT    | /projects/:id   | Update project      | Yes  |
| DELETE | /projects/:id   | Delete project      | Yes  |

### Tasks
| Method | Endpoint                       | Description              | Auth |
|--------|--------------------------------|--------------------------|------|
| GET    | /projects/:projectId/tasks     | Get all tasks (filterable) | Yes  |
| GET    | /projects/:projectId/tasks/:id | Get one task             | Yes  |
| POST   | /projects/:projectId/tasks     | Create task              | Yes  |
| PUT    | /projects/:projectId/tasks/:id | Update task              | Yes  |
| DELETE | /projects/:projectId/tasks/:id | Delete task              | Yes  |

**Filter tasks:**
```
GET /projects/:projectId/tasks?status=done
GET /projects/:projectId/tasks?priority=high
GET /projects/:projectId/tasks?status=pending&priority=medium
```

### Authentication Header
```
Authorization: Bearer <your_jwt_token>
```

---

## .env.example
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/project_manager
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=7d
```
