import User from '../models/User.js';
import { sendTokenResponse } from '../utils/generateToken.js';

// Hardcoded admin accounts
const ADMIN_ACCOUNTS = [
  { email: process.env.ADMIN_EMAIL_F, password: process.env.ADMIN_PASSWORD, name: process.env.ADMIN_NAME },
  { email: process.env.ADMIN_EMAIL_S, password: process.env.ADMIN_PASSWORD_S, name: process.env.ADMIN_NAME_S },
];

// @desc    Register a new user
// @route   POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      phone,
      password,
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Check hardcoded admin accounts first
    const adminAccount = ADMIN_ACCOUNTS.find(
      (a) => a.email === email.toLowerCase() && a.password === password
    );

    if (adminAccount) {
      let adminUser = await User.findOne({ email: adminAccount.email.toLowerCase() });
      if (!adminUser) {
        adminUser = await User.create({
          name: adminAccount.name,
          email: adminAccount.email.toLowerCase(),
          phone: '0000000000',
          password: adminAccount.password,
          role: 'admin',
        });
      }
      return sendTokenResponse(adminUser, 200, res);
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Get user profile
// @route   GET /api/auth/profile
const getProfile = async (req, res) => {
  res.status(200).json(req.user);
};

export { register, login, logout, getProfile };
