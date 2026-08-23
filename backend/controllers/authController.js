const User = require('../models/User');
const Channel = require('../models/Channel');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const ensureUserChannel = async (user) => {
  if (user.channelId) return user;

  let channelName = user.username;
  let suffix = 0;
  while (await Channel.exists({ name: channelName })) {
    suffix += 1;
    channelName = `${user.username} Channel${suffix > 1 ? ` ${suffix}` : ''}`;
  }

  const channel = await Channel.create({
    owner: user._id,
    name: channelName,
    description: `${user.username}'s channel`,
  });

  user.channelId = channel._id;
  await user.save();
  return user;
};

// @desc    Register new user
// @route   POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ $or: [{ email }, { username }] });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ username, email, password });
    await ensureUserChannel(user);
    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      channelId: user.channelId,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    await ensureUserChannel(user);

    res.json({
      _id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      channelId: user.channelId,
      token: generateToken(user._id),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await ensureUserChannel(user);
    await user.populate('channelId');
    res.json(user);
  } catch (err) {
    next(err);
  }
};