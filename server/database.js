import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.resolve(__dirname, 'wefinance.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database at:', dbPath);
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    // 1. Profile Table
    db.run(`
      CREATE TABLE IF NOT EXISTS profile (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        age INTEGER,
        gender TEXT,
        occupation TEXT,
        city TEXT,
        health_status TEXT,
        pre_existing TEXT,
        smoker INTEGER,
        drinker INTEGER,
        annual_income REAL,
        budget REAL,
        existing_coverage REAL,
        insurance_types TEXT,
        coverage_preference TEXT,
        family_size INTEGER,
        priority_features TEXT
      )
    `);

    // 2. Saved Plans Table
    db.run(`
      CREATE TABLE IF NOT EXISTS saved_plans (
        id TEXT PRIMARY KEY,
        name TEXT,
        provider TEXT,
        category TEXT,
        monthly_premium REAL,
        annual_premium REAL,
        coverage_amount REAL,
        features TEXT,
        exclusions TEXT,
        waiting_period TEXT,
        claim_settlement REAL,
        age_min INTEGER,
        age_max INTEGER,
        ideal_for TEXT,
        rating REAL,
        highlights TEXT,
        pre_existing_cover INTEGER,
        pre_existing_wait_years INTEGER,
        maternity_cover INTEGER,
        description TEXT,
        saved_at TEXT
      )
    `);

    // 3. Tasks Table
    db.run(`
      CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        text TEXT,
        category TEXT,
        priority TEXT,
        due_date TEXT,
        completed INTEGER,
        created_at TEXT
      )
    `);

    // 4. Reminders Table
    db.run(`
      CREATE TABLE IF NOT EXISTS reminders (
        id TEXT PRIMARY KEY,
        plan_name TEXT,
        amount REAL,
        due_date TEXT,
        frequency TEXT,
        notes TEXT,
        is_paid INTEGER,
        created_at TEXT
      )
    `);

    // Check if profile table is empty, and insert initial demo data
    db.get('SELECT COUNT(*) as count FROM profile', [], (err, row) => {
      if (err) {
        console.error('Error checking profile table:', err.message);
        return;
      }
      if (row.count === 0) {
        console.log('Pre-populating SQLite database with initial demo data...');
        insertDemoData();
      }
    });
  });
}

function insertDemoData() {
  // Insert profile
  const profileSql = `
    INSERT INTO profile (
      age, gender, occupation, city, health_status, pre_existing, smoker, drinker,
      annual_income, budget, existing_coverage, insurance_types, coverage_preference,
      family_size, priority_features
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(profileSql, [
    32, 'male', 'salaried', 'Mumbai', 'good', JSON.stringify(['None']), 0, 0,
    1200000, 2500, 0, JSON.stringify(['health', 'term life']), '', 3,
    JSON.stringify(['No Room Rent Cap', 'Cashless Coverage'])
  ]);

  // Insert saved plan (HDFC Ergo Optima Secure)
  const planSql = `
    INSERT OR IGNORE INTO saved_plans (
      id, name, provider, category, monthly_premium, annual_premium, coverage_amount,
      features, exclusions, waiting_period, claim_settlement, age_min, age_max,
      ideal_for, rating, highlights, pre_existing_cover, pre_existing_wait_years,
      maternity_cover, description, saved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(planSql, [
    'health-002',
    'HDFC Ergo Optima Secure',
    'HDFC Ergo General Insurance',
    'Health Insurance',
    1200,
    13500,
    1000000,
    JSON.stringify([
      'Sum insured reload up to 100%',
      'No room rent capping',
      '10,000+ cashless network hospitals',
      'Day care treatments covered',
      'Organ donor expenses covered',
      'Annual wellness benefits',
      'Road ambulance up to ₹3,000',
      'Post-hospitalization: 60 days'
    ]),
    JSON.stringify([
      'Pre-existing diseases: 4-year waiting period',
      'Dental unless accident-related',
      'Infertility treatments excluded'
    ]),
    '30 days (general), 2 years (specific), 4 years (pre-existing)',
    89,
    18,
    65,
    JSON.stringify(['professionals', 'families', 'premium seekers']),
    4.5,
    JSON.stringify(['100% reload', 'Organ donor cover', 'Wellness benefits']),
    1,
    4,
    0,
    'Premium health coverage with 100% sum insured reload and extensive network. Perfect for those wanting maximum coverage without room restrictions.',
    new Date().toISOString()
  ]);

  // Insert tasks
  const taskSql = `
    INSERT OR IGNORE INTO tasks (id, text, category, priority, due_date, completed, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(taskSql, [
    'task-1',
    'Run the AI Advisor for family floater options',
    'Insurance',
    'high',
    new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    0,
    new Date().toISOString()
  ]);
  db.run(taskSql, [
    'task-2',
    'Compare HDFC Ergo and Star Health policy exclusions',
    'Insurance',
    'medium',
    new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    0,
    new Date().toISOString()
  ]);

  // Insert reminders
  const reminderSql = `
    INSERT OR IGNORE INTO reminders (id, plan_name, amount, due_date, frequency, notes, is_paid, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(reminderSql, [
    'rem-1',
    'HDFC Ergo Optima Secure',
    1200,
    new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    'monthly',
    'Premium auto-remind for HDFC Ergo Optima Secure',
    0,
    new Date().toISOString()
  ]);
}

export default db;
