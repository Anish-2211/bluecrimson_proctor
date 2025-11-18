const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

// In-memory store (PoC only)
const exams = {};

// Issue exam token + nonce
app.post('/api/exam/start', (req, res) => {
  const { studentId } = req.body;
  if (!studentId) return res.status(400).json({ error: 'studentId required' });

  const examId = uuidv4();
  const nonce = uuidv4();
  exams[examId] = { studentId, nonce, startedAt: Date.now() };

  res.json({ examId, nonce, examUrl: `http://localhost:3000/exam/${examId}` });
});

// Simple attestation check (PoC)
app.post('/api/exam/attest', (req, res) => {
  const { examId, attestation } = req.body;
  if (!exams[examId]) return res.status(404).json({ error: 'exam not found' });

  // PoC: we expect attestation === nonce (in real: signed response)
  if (attestation === exams[examId].nonce) {
    exams[examId].attested = true;
    return res.json({ ok: true });
  } else {
    return res.status(401).json({ ok: false, error: 'invalid attestation' });
  }
});

app.post('/api/heartbeat', (req, res) => {
  // receives extension heartbeats for monitoring
  console.log('heartbeat', req.body);
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`API listening on ${PORT}`));
