const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const transporter = require('../config/mailer');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// Register Route
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already in use' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    const verificationToken = uuidv4();

    // Create new user
    const newUser = new User({
      email,
      password: hashedPassword,
      name,
      verificationToken,
      isVerified: false
    });

    await newUser.save();

    // Send verification email
    const verificationUrl = `http://${req.headers.host}/api/verify/${verificationToken}`;
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify your RxDelivery account',
      html: `
        <h2>Please verify your email</h2>
        <p>Click <a href="${verificationUrl}">here</a> to verify your account.</p>
        <p>Or copy this link: ${verificationUrl}</p>
      `
    });

    res.status(201).json({ 
      message: 'Registration successful! Please check your email to verify your account.',
      userId: newUser._id 
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Registration failed. Please try again.' });
  }
});

// Verify Email Route
router.get('/verify/:token', async (req, res) => {
  try {
    const user = await User.findOne({ verificationToken: req.params.token });
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid verification token' });
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.status(200).json({ message: 'Email verified successfully!' });
  } catch (err) {
    console.error('Verification error:', err);
    res.status(500).json({ message: 'Email verification failed' });
  }
});

// Login Route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if email is verified
    if (!user.isVerified) {
      return res.status(401).json({ 
        message: 'Email not verified. Please check your inbox.' 
      });
    }

    // Validate password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Create JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      maxAge: 3600000, // 1 hour
      domain: process.env.NODE_ENV === 'production' ? '.yourdomain.com' : 'localhost'
    });

    res.status(200).json({ 
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        googleId: user.googleId
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Login failed. Please try again.' });
  }
});

// Strict Logout Route
router.post('/logout', (req, res) => {
  // Clear token cookie
  res.clearCookie('token', {
    path: '/',
    domain: process.env.NODE_ENV === 'production' ? '.yourdomain.com' : 'localhost'
  });

  // Destroy Passport and session
  req.logout(() => {
    req.session.destroy(err => {
      if (err) {
        console.error('Session destruction error:', err);
        return res.status(500).json({ success: false, message: 'Logout failed' });
      }

      // Clear all possible auth cookies
      res.clearCookie('connect.sid', {
        path: '/',
        domain: process.env.NODE_ENV === 'production' ? '.yourdomain.com' : 'localhost'
      });
      res.clearCookie('google-auth', {
        path: '/',
        domain: process.env.NODE_ENV === 'production' ? '.yourdomain.com' : 'localhost'
      });

      return res.json({ 
        success: true, 
        message: 'Fully logged out from all systems' 
      });
    });
  });
});

// Strict Auth Check
router.get('/check-auth', (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ 
      isAuthenticated: false,
      message: 'No active session' 
    });
  }
  
  // For Google auth, verify the session is fresh
  if (req.user.googleId) {
    const sessionAge = Date.now() - req.session.cookie._expires;
    if (sessionAge > 0) {
      return res.status(401).json({ 
        isAuthenticated: false,
        message: 'Google session expired' 
      });
    }
  }

  res.json({ 
    isAuthenticated: true,
    user: {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      googleId: req.user.googleId,
      photo: req.user.photo
    },
    authType: req.user.googleId ? 'google' : 'local'
  });
});

module.exports = router;