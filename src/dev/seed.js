'use strict';

const mongoose = require('mongoose');
const Category = require('../models/Category');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('✅ Connected to MongoDB');

  const existing = await Category.findOne({ name: 'Electronics' });
  if (existing) {
    console.log(`ℹ️ Category already exists: ${existing._id}`);
    process.exit(0);
  }

  const category = new Category({
    name: 'Electronics',
    description: 'Electronic items and gadgets',
  });
  await category.save();

  console.log('✅ Category created successfully:');
  console.log(`_id: ${category._id}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});
