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
## 7. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of JobTrack. It supported different stages of the development lifecycle, including understanding application requirements, React component development, REST API implementation, database integration, authentication, debugging, and testing.

The AI-generated suggestions were reviewed, integrated, and independently verified through code inspection and application testing.

### 7.1 Development Activities Using Code0

#### Activity 1: React Component Development

**Task:** Development of reusable frontend components for JobTrack.

**How Code0 helped:**
- Assisted in understanding the component structure of the React application.
- Helped develop and refine components such as Dashboard, ApplicationForm, ApplicationTable, and Sidebar.
- Suggested improvements to component state management and API communication.

**Independent Verification:**
- Checked component rendering in the browser.
- Tested adding, editing, and deleting job applications.
- Verified search, filtering, and application status updates.

**Final Outcome:**

Successfully developed a modular React frontend with reusable components and functional job application management features.

#### Activity 2: REST API Development and Database Integration

**Task:** Implementation of backend APIs and integration with MongoDB.

**How Code0 helped:**
- Assisted in structuring Express routes and controllers.
- Helped implement CRUD operations for job applications.
- Provided suggestions for integrating Mongoose models with MongoDB.
- Assisted with request validation and handling invalid API requests.

**Independent Verification:**
- Tested API endpoints using the VS Code REST Client.
- Verified successful application creation, retrieval, updating, and deletion.
- Checked responses for missing required fields, invalid URLs, unsupported fields, malformed JSON, and unknown routes.

**Final Outcome:**

Implemented REST APIs connected to MongoDB, enabling persistent storage and management of job application records.

#### Activity 3: JWT Authentication and Authorization

**Task:** Implementation of secure user authentication and user-specific data access.

**How Code0 helped:**
- Assisted in implementing user registration and login APIs.
- Helped integrate bcryptjs for password hashing.
- Suggested JWT-based authentication middleware.
- Assisted in protecting application routes and restricting access to user-owned records.

**Independent Verification:**
- Tested user registration and login.
- Checked that accessing application APIs without a token returned an unauthorized response.
- Tested authenticated API requests using a Bearer token.
- Registered a second user and verified that the second account could not access the first user's applications.
- Tested logout and login functionality through the frontend.

**Final Outcome:**

Implemented JWT-based authentication and authorization with user-specific application data isolation.

#### Activity 4: Debugging and Error Handling

**Task:** Identifying and resolving frontend and backend integration issues.

**How Code0 helped:**
- Assisted in understanding React import and component errors.
- Helped identify API communication issues.
- Suggested corrections to route configuration and authentication integration.
- Assisted in improving error handling for failed requests.

**Independent Verification:**
- Restarted the backend and frontend after configuration changes.
- Checked browser console errors and backend terminal output.
- Tested login, registration, protected routes, and application operations.
- Verified that appropriate error responses were returned for invalid requests.

**Final Outcome:**

Resolved development issues and improved the reliability of communication between the frontend, backend, and database.

#### Activity 5: API Testing and Functional Verification

**Task:** Testing the backend APIs and verifying application functionality.

**How Code0 helped:**
- Assisted in preparing API test scenarios.
- Helped identify positive and negative test cases.
- Suggested tests for CRUD operations, authentication, validation, and error handling.
- Assisted in interpreting HTTP status codes and API responses.

**Independent Verification:**
- Executed API requests using the VS Code REST Client.
- Tested missing required fields and invalid input.
- Tested malformed JSON and unknown API routes.
- Verified application retrieval, updating, and deletion.
- Tested authenticated and unauthenticated API access.

**Final Outcome:**

Performed functional and negative API testing to verify the main application workflows, authentication requirements, and error-handling behavior.

### 7.2 Summary of AI-Assisted Development

Code0 was used as a development assistant rather than a replacement for independent development and testing.

Its suggestions helped accelerate implementation, understand technical concepts, and resolve development issues. The final code and application functionality were reviewed and tested independently before integration.

