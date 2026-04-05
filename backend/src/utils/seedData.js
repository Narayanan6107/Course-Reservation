const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Course = require('../models/Course');

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected for seeding...');

    await User.deleteMany();
    await Course.deleteMany();

    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@system.com',
      password: 'password123',
      role: 'admin',
    });

    const instructor = await User.create({
      name: 'Dr. Smith',
      email: 'smith@instructor.com',
      password: 'password123',
      role: 'instructor',
    });

    const student = await User.create({
      name: 'John',
      email: 'student@student.com',
      password: 'password123',
      role: 'student',
      interests: ['web', 'ai']
    });

    await Course.create([
      {
        title: 'Introduction to React',
        description: 'Learn the basics of React.',
        instructor: instructor._id,
        credits: 3,
        capacity: 2,
        tags: ['web', 'frontend'],
        schedule: [{ day: 'Monday', startTime: '10:00', endTime: '12:00' }],
      },
      {
        title: 'Advanced AI',
        description: 'Deep dive into neural networks.',
        instructor: instructor._id,
        credits: 4,
        capacity: 50,
        tags: ['ai', 'machine-learning'],
        schedule: [{ day: 'Tuesday', startTime: '14:00', endTime: '16:00' }],
      }
    ]);

    console.log('Data seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
