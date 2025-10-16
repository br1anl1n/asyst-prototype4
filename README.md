# CommonJob - Job Application Platform

A full-stack Next.js application for job applications with a candidate profile management system.

## Features

- **Profile Management**: View and edit candidate information including:
  - Name, Email, School, Degree, GPA
  - LinkedIn URL
  - Resume upload (simulated)
- **Real-time Editing**: Toggle between view and edit modes
- **API Integration**: Express.js backend with RESTful endpoints
- **Toast Notifications**: Success/error feedback for user actions
- **Responsive Design**: Mobile-friendly Tailwind CSS styling

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Hot Toast** - Toast notifications

### Backend
- **Express.js** - Node.js web framework
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request body parsing

## Project Structure

```
commonjob/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── profile/           # Profile page
│       └── page.tsx       # Profile component
├── server/                # Express API server
│   └── index.js           # Server entry point
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # This file
```

## Setup Instructions

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd /Users/b-lin/Downloads/asyst-prototype4
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Application

### Option 1: Run Both Servers Separately (Recommended)

1. **Start the Express API server** (Terminal 1)
   ```bash
   npm run server
   ```
   The API server will run on `http://localhost:3001`

2. **Start the Next.js development server** (Terminal 2)
   ```bash
   npm run dev
   ```
   The web application will run on `http://localhost:3000`

### Option 2: Quick Start (API Server Only)
If you only want to test the API endpoints:
```bash
npm run server
```

## Usage

1. **Open your browser** and navigate to `http://localhost:3000`

2. **Navigate to Profile Page**
   - Click "View Profile" on the home page
   - Or go directly to `http://localhost:3000/profile`

3. **Edit Profile Information**
   - Click the "Edit" button to switch to edit mode
   - Modify any field (name, email, school, degree, GPA, LinkedIn URL)
   - Upload a resume file (simulated)
   - Click "Save" to update the profile
   - Click "Cancel" to discard changes

4. **View Changes**
   - After saving, you'll see a success toast notification
   - The profile will switch back to view mode
   - All changes are persisted in the mock database

## API Endpoints

### GET /api/profile
Returns the current user profile data.

**Response:**
```json
{
  "name": "John Doe",
  "email": "john.doe@email.com",
  "school": "Stanford University",
  "degree": "Computer Science",
  "gpa": "3.8",
  "linkedinUrl": "https://linkedin.com/in/johndoe",
  "resumeFileName": "No file uploaded"
}
```

### PUT /api/profile
Updates the user profile data.

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@email.com",
  "school": "Updated School",
  "degree": "Updated Degree",
  "gpa": "3.9",
  "linkedinUrl": "https://linkedin.com/in/updated",
  "resumeFileName": "resume.pdf"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "profile": { /* updated profile data */ }
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## Development

### Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run server` - Start the Express API server
- `npm run lint` - Run ESLint

### Customization

- **Styling**: Modify `tailwind.config.js` for custom Tailwind configuration
- **API**: Update `server/index.js` to add new endpoints or modify existing ones
- **Profile Fields**: Add new fields in the Profile component and update the API accordingly

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Make sure ports 3000 and 3001 are available
   - Kill existing processes using these ports

2. **CORS Errors**
   - Ensure the Express server is running on port 3001
   - Check that CORS is properly configured in the server

3. **Build Errors**
   - Run `npm install` to ensure all dependencies are installed
   - Check TypeScript errors with `npm run lint`

## License

This project is for demonstration purposes.
