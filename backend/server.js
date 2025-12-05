const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// --- Database Connection ---
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'findash',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

// --- Health Check Endpoint ---
app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json({ 
      status: 'ok', 
      service: 'findash-backend', 
      db: 'connected', 
      time: result.rows[0].now 
    });
  } catch (err) {
    res.status(500).json({ 
      status: 'error', 
      db: 'disconnected', 
      error: err.message 
    });
  }
});

// --- Initial Seed Data ---
const SEED_DATA = {
  accounts: [
    { name: 'Checking', number: '*9028', balance: 35.67, available: 35.67, type: 'Checking' },
    { name: 'High Yield Savings Account', number: '*3477', balance: 10000.02, available: 10000.02, type: 'Savings' },
    { name: 'Savings', number: '*3901', balance: 318.44, available: 323.44, type: 'Savings' },
    { name: 'Advantage', number: '*7354', balance: 0.00, available: 25000.00, type: 'Credit Card' },
    { name: 'Amex EveryDay® Card', number: '*7001', balance: 514.22, available: 28385.78, type: 'Credit Card' },
    { name: 'Citi Double Cash® Card-0697', number: '*0697', balance: 0.00, available: 7900.00, type: 'Credit Card' },
    { name: 'Freedom 5k', number: '*4291', balance: 1298.34, available: 3701.66, type: 'Credit Card' },
  ],
  transactions: [
    { date: 'Nov 20', payee: 'American Express Credit Card', category: 'Credit Card Payment', account_hint: 'High Yield', amount: 228.00, type: 'debit', icon: 'amex' },
    { date: 'Nov 20', payee: 'Burger King', category: 'Fast Food', account_hint: 'Amex EveryDay', amount: 4.33, type: 'debit', icon: 'food' },
    { date: 'Nov 20', payee: 'Valley Stream Wine &valley', category: 'Alcohol & Bars', account_hint: 'Amex EveryDay', amount: 47.78, type: 'debit', icon: 'wine' },
    { date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account_hint: 'Amex EveryDay', amount: 316.32, type: 'credit', icon: 'amex' },
    { date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account_hint: 'Amex EveryDay', amount: 300.00, type: 'credit', icon: 'amex' },
    { date: 'Nov 19', payee: 'Payment', category: 'Credit Card Payment', account_hint: 'Amex EveryDay', amount: 228.00, type: 'credit', icon: 'amex' },
    { date: 'Nov 18', payee: 'Liquor Warehouse Valley', category: 'Alcohol & Bars', account_hint: 'Amex EveryDay', amount: 54.30, type: 'debit', icon: 'wine' },
    { date: 'Nov 17', payee: 'Discover Cona Prearrange', category: 'Income', account_hint: 'High Yield', amount: 100.00, type: 'credit', icon: 'discover' },
    { date: 'Nov 17', payee: 'Transfer From 9028', category: 'Transfer', account_hint: 'Savings', amount: 300.00, type: 'credit', icon: 'jovia' },
    { date: 'Nov 17', payee: 'Transfer To 3901', category: 'Transfer', account_hint: 'Checking', amount: 300.00, type: 'debit', icon: 'jovia' },
    { date: 'Nov 15', payee: 'Google One', category: 'Electronics & Software', account_hint: 'Amex EveryDay', amount: 2.17, type: 'debit', icon: 'google' },
  ],
  budgetItems: [
    { category: 'Shopping', amount: 1582, icon: 'ShoppingBag' },
    { category: 'Dining', amount: 850, icon: 'Utensils' },
    { category: 'Utilities', amount: 450, icon: 'Zap' },
    { category: 'Rent', amount: 2200, icon: 'Home' },
    { category: 'Transport', amount: 300, icon: 'Car' },
    { category: 'Entertainment', amount: 200, icon: 'Wine' },
    { category: 'Coffee', amount: 80, icon: 'Coffee' },
  ],
  recurringItems: [
    { name: 'Public Service Enterprise Group', date: 'Nov 24', amount: 218.00, is_income: false, icon: '' },
    { name: 'Credit Interest Income', date: 'Dec 1', amount: 0.01, is_income: true, icon: 'jovia' },
    { name: 'Interest Payment', date: 'Dec 1', amount: 28.02, is_income: true, icon: 'amex' },
    { name: 'Visible', date: 'Dec 7', amount: 15.00, is_income: false, icon: 'visible' },
    { name: 'Google One', date: 'Dec 15', amount: 2.17, is_income: false, icon: 'google' },
  ],
  spendingTrends: [
    { month: 'Jun', amount: 0 },
    { month: 'Jul', amount: 0 },
    { month: 'Aug', amount: 0 },
    { month: 'Sep', amount: 0 },
    { month: 'Oct', amount: 0 },
    { month: 'Nov', amount: 0 },
  ]
};

// --- Initialization Logic ---
const initDB = async () => {
  let retries = 5;
  while (retries) {
    try {
      await pool.query('SELECT NOW()');
      break;
    } catch (err) {
      console.log(`Waiting for DB... (${retries} retries left)`);
      retries -= 1;
      await new Promise(res => setTimeout(res, 2000));
    }
  }

  try {
    // Drop tables for development cleanliness
    await pool.query('DROP TABLE IF EXISTS spending_trends');
    await pool.query('DROP TABLE IF EXISTS recurring_items');
    await pool.query('DROP TABLE IF EXISTS budget_items');
    await pool.query('DROP TABLE IF EXISTS transactions');
    await pool.query('DROP TABLE IF EXISTS accounts');
    await pool.query('DROP TABLE IF EXISTS users');

    // 1. Users Table
    await pool.query(`
      CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL,
        email TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // 2. Accounts Table
    await pool.query(`
      CREATE TABLE accounts (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        name TEXT,
        number TEXT,
        balance DECIMAL,
        available DECIMAL,
        type TEXT
      );
    `);

    // 3. Transactions Table
    await pool.query(`
      CREATE TABLE transactions (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        account_id INTEGER REFERENCES accounts(id),
        date TEXT,
        payee TEXT,
        category TEXT,
        amount DECIMAL,
        type TEXT,
        icon TEXT
      );
    `);

    // 4. Budget Items
    await pool.query(`
      CREATE TABLE budget_items (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        category TEXT,
        amount DECIMAL,
        icon TEXT
      );
    `);

    // 5. Recurring Items
    await pool.query(`
      CREATE TABLE recurring_items (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        name TEXT,
        date TEXT,
        amount DECIMAL,
        is_income BOOLEAN,
        icon TEXT
      );
    `);

    // 6. Trends
    await pool.query(`
      CREATE TABLE spending_trends (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        month TEXT,
        amount DECIMAL
      );
    `);

    console.log("✅ Database Schema Created");

    // --- SEEDING ---
    const userRes = await pool.query("INSERT INTO users (username) VALUES ('Demo User') RETURNING id");
    const userId = userRes.rows[0].id;
    await pool.query("INSERT INTO users (username) VALUES ('Test User')");

    console.log(`🌱 Seeding data for User ID: ${userId}`);

    const accountMap = {};
    for (const acc of SEED_DATA.accounts) {
      const res = await pool.query(
        'INSERT INTO accounts (user_id, name, number, balance, available, type) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
        [userId, acc.name, acc.number, acc.balance, acc.available, acc.type]
      );
      if (acc.name.includes("Checking")) accountMap["Checking"] = res.rows[0].id;
      if (acc.name.includes("High Yield")) accountMap["High Yield"] = res.rows[0].id;
      if (acc.name.includes("Savings") && !acc.name.includes("High")) accountMap["Savings"] = res.rows[0].id;
      if (acc.name.includes("Amex")) accountMap["Amex EveryDay"] = res.rows[0].id;
      accountMap["Default"] = res.rows[0].id; 
    }

    for (const tx of SEED_DATA.transactions) {
      let accId = accountMap[tx.account_hint] || accountMap["Default"];
      await pool.query(
        'INSERT INTO transactions (user_id, account_id, date, payee, category, amount, type, icon) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
        [userId, accId, tx.date, tx.payee, tx.category, tx.amount, tx.type, tx.icon]
      );
    }

    for (const b of SEED_DATA.budgetItems) {
      await pool.query(
        'INSERT INTO budget_items (user_id, category, amount, icon) VALUES ($1, $2, $3, $4)',
        [userId, b.category, b.amount, b.icon]
      );
    }

    for (const r of SEED_DATA.recurringItems) {
      await pool.query(
        'INSERT INTO recurring_items (user_id, name, date, amount, is_income, icon) VALUES ($1, $2, $3, $4, $5, $6)',
        [userId, r.name, r.date, r.amount, r.is_income, r.icon]
      );
    }

    for (const s of SEED_DATA.spendingTrends) {
      await pool.query(
        'INSERT INTO spending_trends (user_id, month, amount) VALUES ($1, $2, $3)',
        [userId, s.month, s.amount]
      );
    }
    
    console.log("✅ Database Seeded Successfully!");

  } catch (err) {
    console.error("❌ Database Initialization Error:", err);
    setTimeout(initDB, 5000);
  }
};

initDB();

const getUser = (req) => {
  return req.headers['x-user-id'] || 1; 
};

// --- Routes ---

app.post('/api/login', async (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).send("Username required");

  try {
    // Check if user exists
    let result = await pool.query("SELECT id, username FROM users WHERE username = $1", [username]);
    
    if (result.rows.length === 0) {
      // Create new user if not exists
      result = await pool.query("INSERT INTO users (username) VALUES ($1) RETURNING id, username", [username]);
      // Note: In a real app we'd seed default data for new users here too
    }
    
    res.json({ success: true, user: result.rows[0] });
  } catch (e) {
    console.error(e);
    res.status(500).send("Login failed");
  }
});

app.get('/api/data', async (req, res) => {
  const userId = getUser(req);
  try {
    const accounts = await pool.query('SELECT * FROM accounts WHERE user_id = $1 ORDER BY id ASC', [userId]);
    
    const transactions = await pool.query(`
      SELECT t.*, a.name as account_name, a.number as account_number 
      FROM transactions t
      JOIN accounts a ON t.account_id = a.id
      WHERE t.user_id = $1 
      ORDER BY t.id DESC
    `, [userId]);
    
    const budgetItems = await pool.query('SELECT * FROM budget_items WHERE user_id = $1', [userId]);
    const recurringItems = await pool.query('SELECT * FROM recurring_items WHERE user_id = $1', [userId]);
    const spendingTrends = await pool.query('SELECT * FROM spending_trends WHERE user_id = $1', [userId]);

    const responseData = {
      accounts: accounts.rows.map(r => ({ ...r, id: r.id.toString(), balance: parseFloat(r.balance), available: parseFloat(r.available) })),
      transactions: transactions.rows.map(r => ({ ...r, id: r.id.toString(), amount: parseFloat(r.amount), account: `${r.account_name} | ${r.account_number}` })),
      budgetItems: budgetItems.rows.map(r => ({ ...r, id: r.id.toString(), amount: parseFloat(r.amount) })),
      recurringItems: recurringItems.rows.map(r => ({ ...r, id: r.id.toString(), amount: parseFloat(r.amount), isIncome: r.is_income })),
      spendingTrends: spendingTrends.rows.map(r => ({ ...r, amount: parseFloat(r.amount) }))
    };

    res.json(responseData);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.post('/api/transactions', async (req, res) => {
  const userId = getUser(req);
  const newTx = req.body;
  if (!newTx) return res.status(400).send("Invalid data");

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const accountNamePart = newTx.account.split(' | ')[0];
    const accountRes = await client.query('SELECT id FROM accounts WHERE name = $1 AND user_id = $2', [accountNamePart, userId]);
    
    if (accountRes.rows.length === 0) throw new Error("Account not found");
    const accountId = accountRes.rows[0].id;

    await client.query(
      'INSERT INTO transactions (user_id, account_id, date, payee, category, amount, type, icon) VALUES ($1, $2, $3, $4, $5, $6, $7, $8)',
      [userId, accountId, newTx.date, newTx.payee, newTx.category, newTx.amount, newTx.type, newTx.icon]
    );

    const updateQuery = newTx.type === 'debit' 
      ? 'UPDATE accounts SET balance = balance - $1 WHERE id = $2 RETURNING *'
      : 'UPDATE accounts SET balance = balance + $1 WHERE id = $2 RETURNING *';
    
    await client.query(updateQuery, [newTx.amount, accountId]);

    await client.query('COMMIT');

    const allAccounts = await client.query('SELECT * FROM accounts WHERE user_id = $1 ORDER BY id ASC', [userId]);
    res.json({ success: true, accounts: allAccounts.rows.map(r => ({ ...r, id: r.id.toString(), balance: parseFloat(r.balance), available: parseFloat(r.available) })) });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).send("Transaction failed");
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`FinDash Backend (PostgreSQL) running on http://localhost:${PORT}`);
});