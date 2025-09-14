const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Replace with your Gmail and App Password
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_GMAIL@gmail.com',
    pass: 'YOUR_APP_PASSWORD'
  }
});

// Send login notification email
app.post('/api/send-login-email', async (req, res) => {
  const { email, name } = req.body;
  try {
    await transporter.sendMail({
      from: '"Deluxe Admin" <YOUR_GMAIL@gmail.com>',
      to: email,
      subject: 'Login Notification',
      text: `Hello ${name},\n\nYou have successfully logged in to Deluxe Admin.\n\nIf this wasn't you, please contact support.`
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Send admin email to user
app.post('/api/send-admin-email', async (req, res) => {
  const { to, subject, message } = req.body;
  try {
    await transporter.sendMail({
      from: '"Deluxe Admin" <YOUR_GMAIL@gmail.com>',
      to,
      subject,
      text: message
    });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log('Backend server running on port 5000'));