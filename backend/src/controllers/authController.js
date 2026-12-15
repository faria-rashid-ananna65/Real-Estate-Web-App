import User from '../models/User.js';
import { sendTokenResponse } from '../utils/generateToken.js';

const getAdminAccounts = () => [
  {
    email: process.env.ADMIN_EMAIL_F?.toLowerCase(),
    password: process.env.ADMIN_PASSWORD,
    name: process.env.ADMIN_NAME || 'Admin',
  },
  {
    email: process.env.ADMIN_EMAIL_S?.toLowerCase(),
    password: process.env.ADMIN_PASSWORD_S,
    name: process.env.ADMIN_NAME_S || 'Secondary Admin',
  },
];

const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
    });

    sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Match env-configured admin accounts before checking regular users
    const matchedAdmin = getAdminAccounts().find(
      (acc) => acc.email && acc.email === normalizedEmail && acc.password === password
    );

    if (matchedAdmin) {
      let adminUser = await User.findOne({ email: normalizedEmail });

      if (!adminUser) {
        adminUser = await User.create({
          name: matchedAdmin.name,
          email: normalizedEmail,
          phone: '0000000000',
          password: matchedAdmin.password,
          role: 'admin',
        });
      }

      return sendTokenResponse(adminUser, 200, res);
    }

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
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

const logout = (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({ message: 'Logged out successfully' });
};

const getProfile = async (req, res) => {
  res.status(200).json(req.user);
};

export { register, login, logout, getProfile };