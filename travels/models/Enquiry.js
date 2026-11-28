
import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  phone: {
    type: String,
    required: true,
    trim: true,
    maxlength: 20
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: 120,
    default: '',
    validate: (v) => !v || /^\S+@\S+\.\S+$/.test(v)
  },
  language: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
    default: ''
  },
  destination: {
    type: String,
    trim: true,
    maxlength: 60,
    default: ''
  },
  travelDate: {
    type: Date
  },
  travellers: {
    type: Number,
    min: 1,
    max: 50,
    default: 2
  },
  message: {
    type: String,
    trim: true,
    maxlength: 1000,
    default: ''
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'closed'],
    default: 'new'
  }
}, {
  timestamps: true
});

const Enquiry =
  mongoose.models.Enquiry ||
  mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
