const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Mock user data storage (in a real app, this would be a database)
let userProfile = {
  name: "John Doe",
  email: "john.doe@email.com",
  school: "Stanford University",
  degree: "Computer Science",
  gpa: "3.8",
  linkedinUrl: "https://linkedin.com/in/johndoe",
  resumeFileName: "No file uploaded"
};

// GET /api/profile - Get user profile
app.get('/api/profile', (req, res) => {
  res.json(userProfile);
});

// PUT /api/profile - Update user profile
app.put('/api/profile', (req, res) => {
  try {
    const { name, email, school, degree, gpa, linkedinUrl, resumeFileName } = req.body;
    
    // Update the profile
    userProfile = {
      name: name || userProfile.name,
      email: email || userProfile.email,
      school: school || userProfile.school,
      degree: degree || userProfile.degree,
      gpa: gpa || userProfile.gpa,
      linkedinUrl: linkedinUrl || userProfile.linkedinUrl,
      resumeFileName: resumeFileName || userProfile.resumeFileName
    };
    
    console.log('Profile updated:', userProfile);
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: userProfile
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  GET  http://localhost:${PORT}/api/profile`);
  console.log(`  PUT  http://localhost:${PORT}/api/profile`);
  console.log(`  GET  http://localhost:${PORT}/health`);
});
