const express = require('express');
const oracledb = require('oracledb');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

const dbConfig = {
  user: 'fyp_admin',
  password: 'admin123',
  connectString: 'localhost:1521/XEPDB1'
};

app.get('/api/dashboard', async (req, res) => {
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);

    const groups = await conn.execute(`
      SELECT g.group_id, g.project_title, g.project_summary, g.supervisor_name, 
             g.github_repo, g.live_link, g.status, c.class_name
      FROM fyp_groups g
      JOIN classes c ON g.class_id = c.class_id
    `);

    const students = await conn.execute(`
      SELECT student_id, roll_no, full_name, email, group_id 
      FROM students ORDER BY student_id
    `);

    const submissions = await conn.execute(`
      SELECT s.submission_id, s.group_id, s.doc_title, s.file_type, 
             TO_CHAR(s.submitted_at, 'DD-MON-YYYY') AS submitted_at,
             f.comments AS feedback, f.supervisor_name
      FROM submissions s
      LEFT JOIN feedback f ON s.submission_id = f.submission_id
      ORDER BY s.submission_id DESC
    `);

    res.json({
      groups: groups.rows,
      students: students.rows,
      submissions: submissions.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});

app.post('/api/submissions', async (req, res) => {
  const { group_id, doc_title, file_type, file_path } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    await conn.execute(
      `INSERT INTO submissions (submission_id, group_id, doc_title, file_type, file_path, submitted_at)
       VALUES ((SELECT NVL(MAX(submission_id), 100) + 1 FROM submissions), :1, :2, :3, :4, SYSDATE)`,
      [group_id, doc_title, file_type, file_path],
      { autoCommit: true }
    );
    res.json({ message: 'Submission saved to Oracle Database!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  } finally {
    if (conn) await conn.close();
  }
});

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000 (Oracle 21c XEPDB1)');
});