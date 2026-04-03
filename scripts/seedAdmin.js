/*
 * Seed a default admin user for quick evaluation.
 * Usage: node scripts/seedAdmin.js (make sure .env is configured)
 */

require('dotenv').config();

const { connectDB } = require('../src/config/db');
const { User } = require('../src/models/user.model');

const email = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
const password = process.env.SEED_ADMIN_PASSWORD || 'admin123';

async function run() {
  try {
    await connectDB();

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name: 'Admin User',
        email,
        password,
        role: 'admin',
        status: 'active',
      });
      console.log(`Created admin user: ${email}`);
    } else {
      user.role = 'admin';
      user.status = 'active';
      if (password) {
        user.password = password; // will re-hash via pre-save hook
      }
      await user.save();
      console.log(`Updated existing admin user: ${email}`);
    }

    console.log('Done. You can now login with the seeded credentials.');
  } catch (err) {
    console.error('Seed failed:', err.message || err);
  } finally {
    process.exit();
  }
}

run();
