import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// MongoDB connection
const MONGODB_URI = 'mongodb+srv://propp2211:nKimLKZjtcMlIIzn@free.cgldx3d.mongodb.net/?retryWrites=true&w=majority&appName=Free';
await mongoose.connect(MONGODB_URI);

const surveyterraUserSchema = new mongoose.Schema({
  fullName: { type: String },
  email: { type: String, unique: true, index: true },
  passwordHash: { type: String },
  onboarding: {
    name: String,
    gender: String,
    age: String,
    country: String,
    zipcode: String,
    employmentStatus: String,
    incomeRange: String,
    educationLevel: String,
    ethnicity: String,
    maritalStatus: String,
    numberOfChildren: String,
    occupation: String,
    industry: String,
    residenceType: String,
    savedAt: Number
  }
}, { timestamps: true });

const SurveyterraUser = mongoose.model('Surveyterra_users', surveyterraUserSchema, 'Surveyterra_users');

// Legacy user schema for backward compatibility
const userSchema = new mongoose.Schema({
  fullName: { type: String },
  email: { type: String, unique: true, index: true },
  passwordHash: { type: String },
  onboarding: {
    name: String,
    gender: String,
    age: String,
    country: String,
    zipcode: String,
    savedAt: Number
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

// Project schema for the projects collection
const projectSchema = new mongoose.Schema({
  projectName: String,
  language: String,
  targeting: mongoose.Schema.Types.Mixed,
  LOI: Number,
  IR: Number,
  projectType: String,
  status: String,
  country: String,
  projectCategory: String,
  sampleSize: Number,
  cpi: Number,
  CPI: Number,
  loi: Number,
  ir: Number,
  childProjects: [mongoose.Schema.Types.Mixed]
}, { strict: false, timestamps: true });

const Project = mongoose.model('Project', projectSchema, 'projects');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

const signToken = (userId) => jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: '7d' });

const authMiddleware = async (req, res, next) => {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
};

// Signup
app.post('/auth/signup', async (req, res) => {
  try {
    const { fullName, email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const exists = await SurveyterraUser.findOne({ email });
    if (exists) return res.status(409).json({ error: 'Email already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await SurveyterraUser.create({ fullName, email, passwordHash });
    const token = signToken(user.id);
    res.json({ token, user: { id: user.id, email: user.email, fullName: user.fullName } });
  } catch (e) {
    res.status(500).json({ error: 'Signup failed' });
  }
});

// Login
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  const user = await SurveyterraUser.findOne({ email });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash || '');
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signToken(user.id);
  res.json({ token, user: { id: user.id, email: user.email, fullName: user.fullName } });
});

// Save onboarding answers
app.post('/onboarding', authMiddleware, async (req, res) => {
  const { 
    name, 
    gender, 
    age, 
    country, 
    zipcode,
    employmentStatus,
    incomeRange,
    educationLevel,
    ethnicity,
    maritalStatus,
    numberOfChildren,
    occupation,
    industry,
    residenceType
  } = req.body || {};
  
  await SurveyterraUser.findByIdAndUpdate(req.userId, { 
    onboarding: { 
      name, 
      gender, 
      age, 
      country, 
      zipcode,
      employmentStatus,
      incomeRange,
      educationLevel,
      ethnicity,
      maritalStatus,
      numberOfChildren,
      occupation,
      industry,
      residenceType,
      savedAt: Date.now() 
    } 
  });
  res.json({ ok: true });
});

// Get user profile with onboarding data
app.get('/user/profile', authMiddleware, async (req, res) => {
  const user = await SurveyterraUser.findById(req.userId).select('-passwordHash');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Get projects endpoint
app.get('/api/projects', async (req, res) => {
  try {
    const { status, limit = 50 } = req.query;
    const query = status ? { status } : {};
    
    const projects = await Project.find(query).limit(parseInt(limit));
    
    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch projects'
    });
  }
});

const port = process.env.PORT || 5175;
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});


