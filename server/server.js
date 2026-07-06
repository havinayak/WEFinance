import express from 'express';
import cors from 'cors';
import db from './database.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ==================== PROFILE ENDPOINTS ====================

// GET user profile (returns the single profile in table)
app.get('/api/profile', (req, res) => {
  db.get('SELECT * FROM profile ORDER BY id DESC LIMIT 1', [], (err, row) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!row) {
      return res.json(null);
    }
    // Parse JSON strings back to arrays
    const profile = {
      ...row,
      preExisting: row.pre_existing ? JSON.parse(row.pre_existing) : [],
      insuranceTypes: row.insurance_types ? JSON.parse(row.insurance_types) : [],
      priorityFeatures: row.priority_features ? JSON.parse(row.priority_features) : [],
      smoker: row.smoker === 1,
      drinker: row.drinker === 1,
      annualIncome: row.annual_income,
      existingCoverage: row.existing_coverage,
      familySize: row.family_size,
    };
    res.json(profile);
  });
});

// POST save user profile
app.post('/api/profile', (req, res) => {
  const p = req.body;
  const sql = `
    INSERT INTO profile (
      age, gender, occupation, city, health_status, pre_existing, smoker, drinker,
      annual_income, budget, existing_coverage, insurance_types, coverage_preference,
      family_size, priority_features
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    p.age || null,
    p.gender || '',
    p.occupation || '',
    p.city || '',
    p.healthStatus || 'good',
    JSON.stringify(p.preExisting || []),
    p.smoker ? 1 : 0,
    p.drinker ? 1 : 0,
    p.annualIncome || 0,
    p.budget || 0,
    p.existingCoverage || 0,
    JSON.stringify(p.insuranceTypes || []),
    p.coveragePreference || '',
    p.familySize || 1,
    JSON.stringify(p.priorityFeatures || [])
  ];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID, ...p });
  });
});

// ==================== SAVED PLANS ENDPOINTS ====================

// GET all saved plans
app.get('/api/saved-plans', (req, res) => {
  db.all('SELECT * FROM saved_plans ORDER BY saved_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const plans = rows.map((row) => ({
      id: row.id,
      name: row.name,
      provider: row.provider,
      category: row.category,
      monthlyPremium: row.monthly_premium,
      annualPremium: row.annual_premium,
      coverageAmount: row.coverage_amount,
      features: row.features ? JSON.parse(row.features) : [],
      exclusions: row.exclusions ? JSON.parse(row.exclusions) : [],
      waitingPeriod: row.waiting_period,
      claimSettlement: row.claim_settlement,
      ageRange: { min: row.age_min, max: row.age_max },
      idealFor: row.ideal_for ? JSON.parse(row.ideal_for) : [],
      rating: row.rating,
      highlights: row.highlights ? JSON.parse(row.highlights) : [],
      preExistingCover: row.pre_existing_cover === 1,
      preExistingWaitYears: row.pre_existing_wait_years,
      maternityCover: row.maternity_cover === 1,
      description: row.description,
      savedAt: row.saved_at
    }));
    res.json(plans);
  });
});

// POST save a plan
app.post('/api/saved-plans', (req, res) => {
  const p = req.body;
  const sql = `
    INSERT OR REPLACE INTO saved_plans (
      id, name, provider, category, monthly_premium, annual_premium, coverage_amount,
      features, exclusions, waiting_period, claim_settlement, age_min, age_max,
      ideal_for, rating, highlights, pre_existing_cover, pre_existing_wait_years,
      maternity_cover, description, saved_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    p.id,
    p.name,
    p.provider,
    p.category,
    p.monthlyPremium,
    p.annualPremium,
    p.coverageAmount,
    JSON.stringify(p.features || []),
    JSON.stringify(p.exclusions || []),
    p.waitingPeriod || '',
    p.claimSettlement || 0,
    p.ageRange?.min || 18,
    p.ageRange?.max || 65,
    JSON.stringify(p.idealFor || []),
    p.rating || 0,
    JSON.stringify(p.highlights || []),
    p.preExistingCover ? 1 : 0,
    p.preExistingWaitYears || 0,
    p.maternityCover ? 1 : 0,
    p.description || '',
    new Date().toISOString()
  ];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: p.id, success: true });
  });
});

// DELETE remove a saved plan
app.delete('/api/saved-plans/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM saved_plans WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, changes: this.changes });
  });
});

// ==================== TASKS ENDPOINTS ====================

// GET all tasks
app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const tasks = rows.map((row) => ({
      id: row.id,
      text: row.text,
      category: row.category,
      priority: row.priority,
      dueDate: row.due_date,
      completed: row.completed === 1,
      createdAt: row.created_at
    }));
    res.json(tasks);
  });
});

// POST add task
app.post('/api/tasks', (req, res) => {
  const t = req.body;
  const sql = `
    INSERT INTO tasks (id, text, category, priority, due_date, completed, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    t.id,
    t.text,
    t.category || 'General',
    t.priority || 'medium',
    t.dueDate || null,
    t.completed ? 1 : 0,
    new Date().toISOString()
  ];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

// PUT update/toggle task status
app.put('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  
  db.run(
    'UPDATE tasks SET completed = ? WHERE id = ?',
    [completed ? 1 : 0, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true, changes: this.changes });
    }
  );
});

// DELETE task
app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM tasks WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, changes: this.changes });
  });
});

// ==================== REMINDERS ENDPOINTS ====================

// GET all reminders
app.get('/api/reminders', (req, res) => {
  db.all('SELECT * FROM reminders ORDER BY due_date ASC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const reminders = rows.map((row) => ({
      id: row.id,
      planName: row.plan_name,
      amount: row.amount,
      dueDate: row.due_date,
      frequency: row.frequency,
      notes: row.notes,
      isPaid: row.is_paid === 1,
      createdAt: row.created_at
    }));
    res.json(reminders);
  });
});

// POST add reminder
app.post('/api/reminders', (req, res) => {
  const r = req.body;
  const sql = `
    INSERT INTO reminders (id, plan_name, amount, due_date, frequency, notes, is_paid, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const params = [
    r.id,
    r.planName,
    r.amount,
    r.dueDate,
    r.frequency || 'monthly',
    r.notes || '',
    r.isPaid ? 1 : 0,
    new Date().toISOString()
  ];

  db.run(sql, params, function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

// PUT update/toggle reminder status
app.put('/api/reminders/:id', (req, res) => {
  const { id } = req.params;
  const { isPaid } = req.body;

  db.run(
    'UPDATE reminders SET is_paid = ? WHERE id = ?',
    [isPaid ? 1 : 0, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true, changes: this.changes });
    }
  );
});

// DELETE reminder
app.delete('/api/reminders/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM reminders WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, changes: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
