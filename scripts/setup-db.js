#!/usr/bin/env node

import dotenv from 'dotenv';
import { initializeDatabase } from '../lib/db.js';

dotenv.config({ path: '.env.local' });

async function main() {
  console.log('🔄 Setting up Kortex database...');

  try {
    await initializeDatabase();
    console.log('✅ Database setup completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup failed:', error);
    process.exit(1);
  }
}

main();
