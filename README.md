# Project Management System with Kanban Board

A complete project management system with authentication, Kanban boards, and team collaboration features.

## Features

### Authentication
- User registration (signup) with validation
- User login with JWT authentication
- Password hashing with bcrypt
- Protected routes
- Token-based authentication

### Project Management
- Create and manage multiple projects
- Color-coded projects for easy identification
- Project ownership and member management
- Delete projects (owner only)

### Kanban Board
- Drag and drop tickets between columns
- Visual task management
- Default columns: To Do, In Progress, Done
- Real-time updates

### Tickets
- Create, edit, and delete tickets
- Priority levels (low, medium, high)
- Assign tickets to team members
- Add tags for organization
- Rich descriptions

### Team Collaboration
- Invite team members by email
- Accept or reject project invitations
- View all project members
- Role-based permissions (owner/member)

## Project Structure

```
project_dali/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── models/
│   │   ├── User.js               # User model schema
│   │   ├── Project.js            # Project model schema
│   │   ├── Column.js             # Column model schema
│   │   ├── Ticket.js             # Ticket model schema
│   │   └── Invitation.js         # Invitation model schema
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── projects.js           # Project routes
│   │   ├── columns.js            # Column routes
│   │   ├── tickets.js            # Ticket routes
│   │   └── invitations.js        # Invitation routes
│   ├── .env                      # Environment variables
│   ├── server.js                 # Main server file
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx         # Login component
    │   │   ├── Signup.jsx        # Signup component
    │   │   ├── Dashboard.jsx     # Protected dashboard
    │   │   ├── ProtectedRoute.jsx # Route protection
    │   │   ├── TicketModal.jsx   # Ticket create/edit modal
    │   │   ├── Invitations.jsx   # Invitations display
    │   │   ├── Auth.css          # Auth styling
    │   │   ├── Dashboard.css     # Dashboard styling
    │   │   ├── TicketModal.css   # Modal styling
    │   │   └── Invitations.css   # Invitations styling
    │   ├── pages/
    │   │   ├── Projects.jsx      # Projects list page
    │   │   ├── KanbanBoard.jsx   # Kanban board page
    │   │   └── InviteMembers.jsx # Invite members page
    │   ├── styles/
    │   │   ├── Projects.css      # Projects page styling
    │   │   ├── KanbanBoard.css   # Kanban board styling
    │   │   └── InviteMembers.css # Invite members styling
    │   ├── services/
    │   │   └── api.js            # API service with all endpoints
    │   ├── App.jsx               # Main app component with routing
    │   ├── index.jsx
    │   └── index.css
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Update the `.env` file if needed:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Change this to a secure random string in production
   - `PORT`: Server port (default: 3636)

4. Start the backend server:
   ```bash
   npm start
   ```

   The server will run on http://localhost:3636

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

   The app will open on http://localhost:3000

## API Endpoints

### Authentication Routes
- **POST** `/api/auth/signup` - Register new user
- **POST** `/api/auth/login` - Login user
- **GET** `/api/auth/protected` - Verify token (protected)

### Project Routes (All Protected)
- **GET** `/api/projects` - Get all user's projects
- **GET** `/api/projects/:id` - Get single project
- **POST** `/api/projects` - Create new project
- **PUT** `/api/projects/:id` - Update project (owner only)
- **DELETE** `/api/projects/:id` - Delete project (owner only)

### Column Routes (All Protected)
- **GET** `/api/columns/project/:projectId` - Get all columns for project
- **POST** `/api/columns` - Create new column
- **PUT** `/api/columns/:id` - Update column
- **DELETE** `/api/columns/:id` - Delete column

### Ticket Routes (All Protected)
- **GET** `/api/tickets/project/:projectId` - Get all tickets for project
- **GET** `/api/tickets/column/:columnId` - Get tickets by column
- **POST** `/api/tickets` - Create new ticket
- **PUT** `/api/tickets/:id` - Update ticket
- **PUT** `/api/tickets/:id/move` - Move ticket (drag & drop)
- **DELETE** `/api/tickets/:id` - Delete ticket

### Invitation Routes (All Protected)
- **GET** `/api/invitations/my-invitations` - Get user's pending invitations
- **POST** `/api/invitations` - Send invitation
- **PUT** `/api/invitations/:id/accept` - Accept invitation
- **PUT** `/api/invitations/:id/reject` - Reject invitation
- **GET** `/api/invitations/project/:projectId/members` - Get project members

## Usage

### Getting Started

1. **Start both servers** (backend on port 3636 and frontend on port 3000)

2. **Sign Up**:
   - Navigate to http://localhost:3000
   - Click "Sign up"
   - Enter username (min 3 characters), email, and password (min 6 characters)
   - Submit the form

3. **Login**:
   - Navigate to http://localhost:3000/login
   - Enter your email and password
   - Submit the form

### Working with Projects

4. **Create a Project**:
   - After login, you'll see the Projects page
   - Click "+ New Project"
   - Enter project name, description, and choose a color
   - Click "Create Project"

5. **View Kanban Board**:
   - Click on any project card to open its Kanban board
   - You'll see three default columns: To Do, In Progress, Done

6. **Create Tickets**:
   - Click "+ Add ticket" button in any column
   - Fill in ticket details:
     - Title (required)
     - Description
     - Priority (low, medium, high)
     - Tags (comma-separated)
     - Assign to a team member
   - Click "Create Ticket"

7. **Drag and Drop**:
   - Click and drag tickets between columns
   - The order is automatically saved

8. **Edit/Delete Tickets**:
   - Click on a ticket to edit it
   - Click the × button on a ticket to delete it

### Team Collaboration

9. **Invite Team Members**:
   - Open a project
   - Click "👥 Manage Members"
   - Enter team member's email address
   - Click "Send Invitation"

10. **Accept Invitations**:
    - Check the Dashboard for pending invitations
    - Click "Accept" or "Reject" for each invitation
    - Accepted projects will appear in your Projects list

11. **View Team Members**:
    - In the Manage Members page, see all current members
    - Project owners have an "Owner" badge

## Security Features

- Passwords are hashed using bcrypt before storing
- JWT tokens for stateless authentication
- Protected routes require valid JWT token
- Input validation on both client and server
- CORS enabled for frontend-backend communication

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- dotenv

### Frontend
- React
- React Router DOM
- Axios
- @hello-pangea/dnd (drag and drop)
- CSS3 with modern design system

## Important Notes

- The JWT_SECRET in `.env` should be changed to a secure random string in production
- MongoDB credentials are included in the `.env` file - keep this file secure
- The authentication token is stored in localStorage
- Token expires after 7 days

## Development

To modify the authentication system:

- Backend routes: `backend/routes/auth.js`
- User model: `backend/models/User.js`
- Frontend components: `frontend/src/components/`
- API service: `frontend/src/services/api.js`
