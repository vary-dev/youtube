require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

const createAdmin = async () => {
  await connectDB();
  const existing = await User.findOne({ email: 'admin@example.com' });
  if (existing) {
    console.log('Admin already exists');
    process.exit();
  }
  const admin = new User({
    username: 'admin',
    email: 'admin@example.com',
    password: 'Admin123!',
    role: 'admin',
  });
  await admin.save();
  console.log('Admin created');
  process.exit();
};

createAdmin();