# JobTrack – Job Application Management System

JobTrack is a MERN stack web application designed to help job seekers manage and track their job applications in one place. Users can create an account, record job applications, monitor application statuses, manage interview details, and view application statistics through an interactive dashboard.

The application uses JWT-based authentication to ensure that each user can securely access their own job application data.

## 1. Features and Functionality

- **User Authentication:** Register and log in securely using email and password.
- **JWT Authorization:** Protected routes and authenticated API requests.
- **Dashboard:** View application statistics and visual charts.
- **Application Management:** Add, view, edit, and delete job applications.
- **Status Tracking:** Track applications through Applied, Interview, Offer Received, Selected, Rejected, and Joined.
- **Search and Filtering:** Search applications by company or job role and filter application records.
- **Interview Management:** Manage interview dates, times, types, and notes.
- **User Data Isolation:** Each user can access only their own applications.
- **Logout:** Securely end the current application session.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JavaScript | Application programming |
| Tailwind CSS | UI styling |
| Shadcn/UI | Reusable UI components |
| Axios | API communication |
| React Router | Frontend navigation |
| JWT | Authentication and authorization |
| bcryptjs | Password hashing |
| Recharts | Dashboard data visualization |
| Git and GitHub | Version control |

## 3. Application Architecture

JobTrack follows a client-server architecture based on the MERN stack.

### Architecture Flow

```text
             USER
               |
               v
       REACT FRONTEND
               |
       Axios API Requests
       (JWT Authorization)
               |
               v
       EXPRESS REST API
               |
        AUTH MIDDLEWARE
               |
               v
       CONTROLLERS
               |
               v
       MONGOOSE MODELS
               |
               v
          MONGODB
```

### Project Structure

```text
JobTrack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── components/
│       │   └── ui/
│       ├── context/
│       ├── lib/
│       ├── pages/
│       ├── routes/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 4. Setup and Installation

### Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone https://github.com/DeveshAuti2005/Job-Tracker.git
```

Navigate into the project:

```bash
cd Job-Tracker
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Replace the placeholder values with your own MongoDB connection string and a strong, randomly generated JWT secret.

**Important:** Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

## 5. Instructions to Run the Application

Both frontend and backend must run simultaneously.

### Start the Backend

Open a terminal:

```bash
cd server
npm run dev
```

Expected output:

```text
MongoDB Connected
JobTrack server running on port 5000
```

### Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

Register a new account or log in to start using JobTrack.

## 6. Screenshots and Demonstration

Screenshots of the application can be added to a `docs/screenshots/` directory.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| Login Page | User authentication |
| Registration Page | New account creation |
| Dashboard | Application statistics and charts |
| Applications Page | Job application management |
| Add Application | Application entry form |
| Interviews Page | Interview management |

Add screenshots using Markdown:

```markdown
![JobTrack Dashboard](docs/screenshots/dashboard.png)
```

**Project Demonstration:** A live demonstration or video walkthrough can be added here when available.

## 7. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of JobTrack.

It helped improve development productivity, generate implementation suggestions, understand errors, and refine application functionality.

AI assistance was used alongside manual coding, testing, debugging, and verification.

## 8. Specific Tasks Performed Using Code0

The following development activities involved AI-assisted support:

1. **Frontend Component Development:** Assistance in creating and improving reusable React components, including the dashboard, application form, application table, and sidebar.

2. **Backend API Development:** Assistance with implementing Express routes and controller logic for creating, retrieving, updating, and deleting job applications.

3. **Authentication Implementation:** Assistance with JWT-based authentication, password hashing using bcryptjs, protected routes, and user-specific data access.

4. **Debugging and Error Resolution:** Assistance in identifying and resolving React component, import, routing, API integration, and configuration issues.

5. **UI and Functionality Improvements:** Assistance in improving dashboard layouts, application status management, search, filtering, and interview management.

Code0 served as a development assistant. The generated suggestions were reviewed, integrated, and tested as part of the development process.

## 9. Future Enhancements

- Email notifications for upcoming interviews.
- Resume upload and management.
- Advanced application analytics.
- Job recommendation functionality.
- Deployment to a cloud hosting platform.

## 10. GitHub Repository

**Project Name:** JobTrack – Job Application Management System

**GitHub Repository:**  
https://github.com/DeveshAuti2005/Job-Tracker

**Developer:** Devesh Auti

---

## Application Screenshots

### Login Page
![Login](docs/screenshots/login.png)

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Applications
![Applications](docs/screenshots/applications.png)

### Add Application
![Add Application](docs/screenshots/add-application.png)

### Interviews
![Interviews](docs/screenshots/interviews.png)