# OpsDesk – Smart Issue & Incident Management System

## 1. Project Description

OpsDesk is a MERN stack-based issue and incident management application designed for small software and IT teams.

It provides a centralized platform where employees can report technical issues, track their progress, and view assigned tasks. Administrators can monitor reported issues, assign them to employees, and manage issue statuses.

The application helps teams organize issue handling and improve task visibility.

## 2. Features

### Admin
- Secure admin login.
- View all reported issues.
- View employee details.
- Assign issues to employees.
- Monitor issue status and priority.
- View dashboard statistics.

### Employee
- Register and log in securely.
- Create and report technical issues.
- View created and assigned issues.
- Update the status of assigned issues.
- Track issue progress.

### Common Features
- JWT-based authentication.
- Role-based access control.
- Password hashing using bcrypt.
- Input validation and error handling.
- MongoDB data persistence.
- Responsive user interface.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JavaScript | Application logic |
| HTML and CSS | User interface |
| Bootstrap | Responsive styling |
| Axios | API communication |
| JWT | Authentication |
| bcryptjs | Password hashing |
| Git and GitHub | Version control |

## 4. System Architecture

```text
          USER / ADMIN
                |
                v
       React.js Frontend
          (Vite)
                |
                v
         Axios HTTP Client
                |
                v
       Node.js + Express API
                |
        -----------------
        |       |       |
      Routes Middleware Controllers
        |       |       |
        -----------------
                |
                v
          Mongoose ODM
                |
                v
           MongoDB
```

### Application Workflow

1. Users register or log in.
2. The backend validates credentials and generates a JWT.
3. The frontend uses the token for protected API requests.
4. Employees create and track issues.
5. Administrators view issues and assign them to employees.
6. Issue information and status changes are stored in MongoDB.

## 5. Project Structure

```text
OpsDesk/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── pages/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── server.js
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/Avoodaiappan2004/OpsDesk
cd OpsDesk
```

### Step 2: Configure the backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/opsdesk
JWT_SECRET=your_secure_secret
NODE_ENV=development
ADMIN_NAME=OpsDesk Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin@123
```

### Step 3: Create the admin account

Run the following command from the `server` directory:

```bash
node scripts/createAdmin.js
```

Use the configured admin email and password to log in.

### Step 4: Start the backend

```bash
npm run dev
```

Backend API:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### Step 5: Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 6: Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 7. Issue Management

Issues support the following priorities:

- Low
- Medium
- High

Issue statuses:

- Open
- In Progress
- Resolved

Administrators can assign issues to employees, while employees can update the status of their assigned issues.

## 8. Testing and Validation

The application was manually checked for the following workflows:

- Employee registration and login.
- Dashboard navigation.
- Issue creation.
- MongoDB data persistence.
- API health check.
- Authentication middleware behavior.
- Shared API error handling.

Automated backend test coverage is not yet configured.

## 9. AI-Assisted Development Experience

Code0, the required VS Code extension, was used as an AI development assistant during the project.

It supported code review, validation analysis, security review, error-handling review, and test planning.

AI-generated suggestions were reviewed and manually applied where appropriate. Application behavior was independently checked through runtime testing.

See `CODE0_USAGE.md` for details of the development activities.

## 10. Future Enhancements

- Email notifications for issue assignments.
- Issue comments and activity history.
- Advanced reporting and analytics.
- Automated backend testing.

## 11. Author

Developed as a MERN stack application for the Frigga Cloud Labs technical assessment.
