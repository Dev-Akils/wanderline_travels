require('dotenv').config();
const crypto = require('crypto');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');

const { PORT = 5000, MONGODB_URI, CLIENT_URL = 'https://wanderline-travels.vercel.app/', JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!MONGODB_URI || !JWT_SECRET || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  console.error('Missing environment variables. Copy .env.example to .env and fill it in.');
  process.exit(1);
}

const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, trim: true, lowercase: true, maxlength: 120, default: '', validate: (v) => !v || /^\S+@\S+\.\S+$/.test(v) },
  language: { type: String, required: true, trim: true, maxlength: 100 ,default: '' },
  destination: { type: String, trim: true, maxlength: 60, default: '' },
  travelDate: { type: Date },
  travellers: { type: Number, min: 1, max: 50, default: 2 },
  message: { type: String, trim: true, maxlength: 1000, default: '' },
  status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
}, { timestamps: true }));

const same = (a, b) => {
  const h = (x) => crypto.createHash('sha256').update(String(x)).digest();
  return crypto.timingSafeEqual(h(a), h(b));
};
const auth = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try { jwt.verify(token, JWT_SECRET); next(); } catch { res.status(401).json({ message: 'Please log in again' }); }
};
const limit = (max, windowMin) => rateLimit({ windowMs: windowMin * 60 * 1000, max, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many requests, try again later' } });

const app = express();
app.use(cors({ origin: CLIENT_URL }));
app.use(express.json({ limit: '20kb' }));

// Public: the website popup form posts here
app.post('/api/enquiries', limit(20, 60), async (req, res) => {
  const { name, phone, email,language, destination, travelDate, travellers, message } = req.body || {};
  //  console.log('Enquiry Request:', req.body);
  try {
    const doc = await Enquiry.create({ name, phone, email,language, destination, travelDate: travelDate || undefined, travellers: travellers || undefined, message });
    res.status(201).json({ id: doc._id });
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: 'Please check the details you entered' });
    console.error(err); res.status(500).json({ message: 'Something went wrong' });
  }
});

// Admin
app.post('/api/admin/login', limit(10, 15), (req, res) => {
  const { email, password } = req.body || {};
  if (same(email, ADMIN_EMAIL) && same(password, ADMIN_PASSWORD)) {
    return res.json({ token: jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '8h' }) });
  }
  res.status(401).json({ message: 'Wrong email or password' });
});

app.get('/api/enquiries', auth, async (req, res) => {
  res.json(await Enquiry.find().sort({ createdAt: -1 }).limit(500).lean());
});

app.patch('/api/enquiries/:id', auth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Bad id' });
  if (!['new', 'contacted', 'closed'].includes(req.body?.status)) return res.status(400).json({ message: 'Bad status' });
  const doc = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }).lean();
  doc ? res.json(doc) : res.status(404).json({ message: 'Not found' });
});

app.delete('/api/enquiries/:id', auth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Bad id' });
  await Enquiry.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

// mongoose.connect(MONGODB_URI)
//   .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
//   .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
