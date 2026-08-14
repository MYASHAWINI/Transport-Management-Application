// Run: npm run seed
// Creates one admin user and a couple of sample buses to get started.
require('dotenv').config();
const bcrypt = require('bcryptjs');
const sequelize = require('../config/db');
const { User, Bus } = require('../models');

async function seed() {
  await sequelize.sync();

  const hashed = await bcrypt.hash('Admin@123', 10);
  const [admin] = await User.findOrCreate({
    where: { email: 'admin@tms.com' },
    defaults: { name: 'Administrator', email: 'admin@tms.com', password: hashed, role: 'admin' }
  });

  const buses = [
    { busNumber: 'TN-01-AB-1234', engineNumber: 'ENG1001', chassisNumber: 'CHS1001', seatCapacity: 52, routeName: 'Chennai - Vellore' },
    { busNumber: 'TN-01-CD-5678', engineNumber: 'ENG1002', chassisNumber: 'CHS1002', seatCapacity: 45, routeName: 'Chennai - Pondicherry' }
  ];
  for (const b of buses) {
    await Bus.findOrCreate({ where: { busNumber: b.busNumber }, defaults: b });
  }

  console.log('Seed complete. Login with admin@tms.com / Admin@123');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
