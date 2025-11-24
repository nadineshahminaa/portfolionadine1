const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const port = 3001; // Backend server port

app.use(express.json());

// Configure nodemailer transporter with example SMTP credentials.
// NOTE: You will need to replace this with your own SMTP credentials or service.
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your.email@gmail.com', // Replace with your email address
    pass: 'your-email-password'   // Replace with your email password or app password
  }
});

app.post('/send-message', (req, res) => {
  const { sender, message } = req.body;

  if (!sender || !message) {
    return res.status(400).json({ error: 'Sender and message are required.' });
  }

  const mailOptions = {
    from: sender,
    to: 'nadineeshahminaa@gmail.com',
    subject: `New message from ${sender}`,
    text: message
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).json({ error: 'Failed to send email.' });
    }
    res.json({ message: 'Message forwarded to email successfully.', info });
  });
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
