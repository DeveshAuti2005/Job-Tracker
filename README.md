# JobTrack – Job Application Management System

JobTrack is a MERN stack web application designed to help job seekers manage and track their job applications in one place.

Users can create an account, record job applications, monitor application statuses, manage interview details, and view application statistics through an interactive dashboard.

The application uses JWT-based authentication to ensure that each user can securely access their own job application data.

## 1. Live Demo

- **Live Application:** https://job-tracker-nu-sandy.vercel.app
- **GitHub Repository:** https://github.com/DeveshAuti2005/Job-Tracker

## 2. Features and Functionality

- **User Authentication:** Register and log in using email and password.
- **JWT Authorization:** Protected routes and authenticated API requests.
- **Dashboard:** View application statistics and visual charts.
- **Application Management:** Add, view, edit, and delete job applications.
- **Status Tracking:** Track applications through Applied, Interview, Offer Received, Selected, Rejected, and Joined.
- **Search and Filtering:** Search applications by company or job role and filter application records.
- **Interview Management:** Manage interview dates, times, types, and notes.
- **User Data Isolation:** Each user can access only their own applications.
- **Logout:** End the current application session.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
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
| Vercel | Frontend deployment |
| Render | Backend deployment |

## 4. Application Architecture

JobTrack follows a client-server architecture based on the MERN stack.

### Architecture Flow

```text
                 USER
                   |
                   v
             REACT FRONTEND
                (Vercel)
                   |
             Axios API Requests
             (JWT Authorization)
                   |
                   v
             EXPRESS REST API
                (Render)
                   |
                   v
             AUTH MIDDLEWARE
                   |
                   v
               CONTROLLERS
                   |
                   v
              MONGOOSE MODELS
                   |
                   v
              MONGODB ATLAS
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

## 5. Setup and Installation

### Prerequisites

Install the following before running the project locally:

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

Open another terminal in the project root:

```bash
cd client
npm install
```

## 6. Running the Application Locally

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

For local development, configure the frontend Axios base URL to point to your local backend:

```javascript
baseURL: "http://localhost:5000/api"
```

For the deployed application, use the deployed backend URL in the Axios configuration.

Register a new account or log in to start using JobTrack.

## 7. Deployment

JobTrack is deployed using cloud hosting services.

| Component | Platform | Status |
|---|---|---|
| Frontend | Vercel | Deployed |
| Backend | Render | Deployed |
| Database | MongoDB Atlas | Cloud hosted |

### Frontend Deployment – Vercel

The React frontend is deployed on Vercel.

**Live URL:** https://job-tracker-nu-sandy.vercel.app

### Backend Deployment – Render

The Express.js backend is deployed on Render.

### Database – MongoDB Atlas

MongoDB Atlas is used to store user accounts and job application records in the cloud.

The backend connects to the database using environment variables configured in Render.

## 8. Screenshots and Demonstration

Screenshots of the application can be added to the `docs/screenshots/` directory.

Suggested screenshots:

| Screenshot | Description |
|---|---|
| Login Page | User authentication |
| Registration Page | New account creation |
| Dashboard | Application statistics and charts |
| Applications Page | Job application management |
| Add Application | Application entry form |
| Interviews