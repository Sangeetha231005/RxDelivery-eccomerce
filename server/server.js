const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const cookieParser = require('cookie-parser');

dotenv.config();
require('./passportConfig');

const app = express();

// Enhanced CORS
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(express.json());
app.use(cookieParser());

// Strict session configuration
app.use(session({
  name: 'rxdelivery.sid',
  secret: process.env.SESSION_SECRET || 'complex-secret-123',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    domain: process.env.NODE_ENV === 'production' ? '.yourdomain.com' : 'localhost'
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// DB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/medicinesDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api', require('./routes/api'));
app.use('/api/medicines', require('./routes/medicines'));

// Strict Google Auth
app.get('/auth/google', (req, res, next) => {
  // Generate new session ID
  req.session.regenerate(err => {
    if (err) return next(err);
    
    // Force fresh authentication
    passport.authenticate('google', {
      scope: ['profile', 'email'],
      prompt: 'select_account consent',
      accessType: 'offline',
      includeGrantedScopes: false
    })(req, res, next);
  });
});

app.get('/auth/google/callback',
  passport.authenticate('google', {
    failureRedirect: '/login',
    session: true
  }),
  (req, res) => {
    // Set session as non-persistent
    req.session.cookie.expires = false;
    res.redirect('http://localhost:3000/dashboard');
  }
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));