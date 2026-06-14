import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Nodemailer transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running normally' });
});

// Contact form submission route
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  
  console.log('Received contact submission:', { name, email, subject, message });

  try {
    // If credentials are not set, just log and return success (for development)
    if (!process.env.EMAIL_PASS || process.env.EMAIL_PASS === 'your_app_password_here') {
      console.log('WARNING: EMAIL_PASS not set. Email will not be sent, but request succeeds.');
      return res.status(200).json({ success: true, message: 'Message received (Email not configured).' });
    }

    // Define the email options
    const mailOptions = {
      from: process.env.EMAIL_USER, // Sender address (your email)
      to: 'sudharsonpv93@gmail.com', // Receiver address (your email)
      replyTo: email, // If you hit "Reply", it will reply to the person who submitted the form
      subject: `Portfolio Contact from ${name}: ${subject}`,
      text: `
You have received a new message from your portfolio website!

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully!');
    
    res.status(200).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
