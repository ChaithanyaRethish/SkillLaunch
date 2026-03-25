const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mysql@chai123',
  database: 'skilllaunch'
});

db.connect((err) => {
  if (err) console.log('DB Error:', err);
  else console.log('MySQL Connected');
});

// ✅ JWT Middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) return res.status(403).send('Token missing');

  const token = authHeader.split(' ')[1] || authHeader;

  jwt.verify(token, 'secretkey', (err, decoded) => {
    if (err) return res.status(401).send('Invalid token');
    req.user = decoded;
    next();
  });
};

// ==============================
// 🔐 AUTH APIs
// ==============================

app.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  if (role === 'admin') {
    return res.status(403).send("Admin cannot be registered");
  }

  db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
    [name, email, hashed, role],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('User Registered');
    }
  );
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.query('SELECT * FROM users WHERE email=?', [email], async (err, result) => {
    if (err || result.length === 0)
      return res.status(400).send('User not found');

    const user = result[0];

    const valid = await bcrypt.compare(password, user.password);

    if (!valid)
      return res.status(401).send('Invalid credentials');

    const token = jwt.sign(
      { id: user.id, role: user.role },
      'secretkey'
    );

    res.json({ token, role: user.role });
  });
});

app.post('/create-admin', verifyToken, async (req, res) => {
  if (req.user.role !== 'admin') {
    return res.status(403).send('Access denied');
  }

  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "admin")',
    [name, email, hashed],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('Admin created');
    }
  );
});

// ==============================
// 📂 CONTENT APIs
// ==============================

app.post('/upload', verifyToken, (req, res) => {
  if (req.user.role !== 'provider') {
    return res.status(403).send('Only providers can upload');
  }

  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).send('Title and content required');
  }

  db.query(
    'INSERT INTO content (title, content, user_id, status) VALUES (?, ?, ?, "pending")',
    [title, content, req.user.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.send('Content submitted for approval');
    }
  );
});

app.get('/content', (req, res) => {
  db.query('SELECT * FROM content WHERE status="approved"', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// ==============================
// 🛠️ ADMIN APIs
// ==============================

app.get('/pending', verifyToken, (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).send('Access denied');

  db.query('SELECT * FROM content WHERE status="pending"', (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

app.post('/approve/:id', verifyToken, (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).send('Access denied');

  db.query(
    'UPDATE content SET status="approved" WHERE id=?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send('Content Approved');
    }
  );
});

app.post('/reject/:id', verifyToken, (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).send('Access denied');

  db.query(
    'UPDATE content SET status="rejected" WHERE id=?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });;
      res.send('Content Rejected');
    }
  );
});

app.post('/logout', (req, res) => {
  res.send('Logout successful');
});

// Test route
app.get('/', (req, res) => {
  res.send('SkillLaunch API is running');
});

// Start server
app.listen(5000, () => {
  console.log('🚀 Server running on port 5000');
});