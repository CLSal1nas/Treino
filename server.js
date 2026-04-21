require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Middleware to check basic DB connection early without failing hard
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', database: err.message });
  }
});

app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, role, full_name as name, email, city, status FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/athletes', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        ap.id as profile_id, ap.athlete_user_id as id,
        u.full_name as name, u.status,
        ap.trainer_user_id as trainerId, 
        d.code as discipline, ap.level, ap.focus 
      FROM athlete_profiles ap 
      JOIN users u ON ap.athlete_user_id = u.id
      JOIN disciplines d ON ap.primary_discipline_id = d.id
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/sessions/:profileId', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.id, s.session_date, s.day_of_week, s.turn_label as turn, s.start_time as start, s.title, s.notes as note, d.code as discipline
      FROM training_sessions s
      JOIN disciplines d ON s.discipline_id = d.id
      WHERE s.athlete_profile_id = ?
    `, [req.params.profileId]);

    for (let session of rows) {
      if (session.session_date) {
        const d = new Date(session.session_date);
        const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        session.day = days[d.getDay()];
      } else {
        const daysArray = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
        session.day = daysArray[session.day_of_week - 1] || 'Lunes';
      }
      
      const [exs] = await pool.query('SELECT exercise_name as name, prescription_text as prescription, weight_kg as weight FROM session_exercises WHERE training_session_id = ? ORDER BY sort_order', [session.id]);
      session.exercises = exs;
    }

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/sessions', async (req, res) => {
  const { athleteId, discipline, day, turn, start, title, note, exercises } = req.body;
  
  try {
    // Basic implementation map mock structure to DB.
    // 1. Get IDs
    const [discRows] = await pool.query('SELECT id FROM disciplines WHERE code = ?', [discipline]);
    if (discRows.length === 0) return res.status(400).json({ error: 'Disciplina no encontrada' });
    const disciplineId = discRows[0].id;
    
    // We assume the trainer is 1 for now (mock user handling)
    const trainerId = 1;
    // Map string day to number
    const daysArray = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    const dayOfWeek = daysArray.indexOf(day) + 1;

    // We assume a default training_plan_id = 1 for the athlete for now
    // Create session
    const [sessionResult] = await pool.query(`
      INSERT INTO training_sessions (training_plan_id, athlete_profile_id, trainer_user_id, discipline_id, day_of_week, turn_label, start_time, title, notes)
      VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [athleteId, trainerId, disciplineId, dayOfWeek, turn, start, title, note]);
    
    const sessionId = sessionResult.insertId;

    // insert exercises
    if (exercises && exercises.length) {
      for (let i = 0; i < exercises.length; i++) {
        const ex = exercises[i];
        await pool.query(`
          INSERT INTO session_exercises (training_session_id, sort_order, exercise_name, prescription_text, weight_kg)
          VALUES (?, ?, ?, ?, ?)
        `, [sessionId, i + 1, ex.name, ex.prescription, ex.weight ? parseFloat(ex.weight) : null]);
      }
    }
    
    res.status(201).json({ success: true, id: sessionId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(\`Server listening on port \${port}\`);
});
