// require('dotenv').config();
// const crypto = require('crypto');
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const jwt = require('jsonwebtoken');
// const rateLimit = require('express-rate-limit');

// const { PORT = 5000, MONGODB_URI, CLIENT_URL = 'https://wanderline-travels.vercel.app/', JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
// if (!MONGODB_URI || !JWT_SECRET || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
//   console.error('Missing environment variables. Copy .env.example to .env and fill it in.');
//   process.exit(1);
// }

// const Enquiry = mongoose.model('Enquiry', new mongoose.Schema({
//   name: { type: String, required: true, trim: true, maxlength: 100 },
//   phone: { type: String, required: true, trim: true, maxlength: 20 },
//   email: { type: String, trim: true, lowercase: true, maxlength: 120, default: '', validate: (v) => !v || /^\S+@\S+\.\S+$/.test(v) },
//   language: { type: String, required: true, trim: true, maxlength: 100 ,default: '' },
//   destination: { type: String, trim: true, maxlength: 60, default: '' },
//   travelDate: { type: Date },
//   travellers: { type: Number, min: 1, max: 50, default: 2 },
//   message: { type: String, trim: true, maxlength: 1000, default: '' },
//   status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new' },
// }, { timestamps: true }));

// const same = (a, b) => {
//   const h = (x) => crypto.createHash('sha256').update(String(x)).digest();
//   return crypto.timingSafeEqual(h(a), h(b));
// };
// const auth = (req, res, next) => {
//   const token = (req.headers.authorization || '').replace('Bearer ', '');
//   try { jwt.verify(token, JWT_SECRET); next(); } catch { res.status(401).json({ message: 'Please log in again' }); }
// };
// const limit = (max, windowMin) => rateLimit({ windowMs: windowMin * 60 * 1000, max, standardHeaders: true, legacyHeaders: false, message: { message: 'Too many requests, try again later' } });

// const app = express();
// app.use(cors({ origin: CLIENT_URL }));
// app.use(express.json({ limit: '20kb' }));







// // mongoose.connect(MONGODB_URI)
// //   .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
// //   .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
