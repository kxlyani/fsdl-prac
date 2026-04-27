const express = require('express');
const mongoose = require('mongoose');

;   // serves index.html
const app = express();
app.use(express.json());
app.use(express.static('public'))
// ── CONNECT TO MONGODB ──
mongoose.connect('mongodb://localhost:27017/studentdb')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// ── SCHEMA & MODEL (#29) ──
const studentSchema = new mongoose.Schema({
  name:    String,  
  rollNo:  String,
  branch:  String
});
const Student = mongoose.model('Student', studentSchema);

// ── SCHEMA & MODEL (#30) ──
const eventSchema = new mongoose.Schema({
  name:      String,
  email:     String,
  eventName: String
});
const Event = mongoose.model('Event', eventSchema);

// ════════════════════════════
//   STUDENT ROUTES (#29)
// ════════════════════════════

// Add student
app.post('/students', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: 'Student added!', student });
});

// Get all students
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// Delete student
app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted!' });
});

// ════════════════════════════
//   EVENT ROUTES (#30)
// ════════════════════════════

// Register for event
app.post('/events', async (req, res) => {
  const event = new Event(req.body);
  await event.save();
  res.json({ message: 'Registered!', event });
});

// Get all registrations
app.get('/events', async (req, res) => {
  const events = await Event.find();
  res.json(events);
});

// ── START SERVER ──
app.listen(3000, () => console.log('Server running on http://localhost:3000'));