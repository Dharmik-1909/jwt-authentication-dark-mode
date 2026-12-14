const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const fail = (res, status, message) => res.status(status).json({ success: false, message });
const text = (v) => (typeof v === 'string' ? v.trim() : '');

exports.register = async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!name || !email || !password) return fail(res, 400, 'Name, email and password are required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(res, 400, 'Enter a valid email address');
  if (password.length < 8 || Buffer.byteLength(password) > 72)
    return fail(res, 400, 'Password must be 8 to 72 characters');

  try {
    await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  } catch (err) {
    if (err.code === 11000) return fail(res, 409, 'Email is already registered');
    throw err;
  }
  res.status(201).json({ success: true, message: 'User registered successfully' });
};

exports.login = async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  if (!email || !password) return fail(res, 400, 'Email and password are required');

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await bcrypt.compare(password, user.password)))
    return fail(res, 401, 'Invalid email or password');

  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1h',
  });
  res.json({ success: true, message: 'Login successful', token });
};

exports.profile = async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return fail(res, 401, 'Not authorized');
  const { id, name, email, createdAt } = user;
  res.json({ success: true, user: { id, name, email, createdAt } });
};
