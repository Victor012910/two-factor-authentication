require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();
const PORT = 3000;

const users = {}; 

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/signup', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/signup', async (req, res) => {
    const { email, password } = req.body;

    if (!email.endsWith('@gmail.com')) {
        return res.status(400).json({ error: 'Only Gmail accounts are allowed.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    users[email] = { password: hashedPassword, twoFACode: null };

    res.json({ message: 'Signup successful!' });
});


app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    
    const user = users[email];
    if (!user) {
        return res.status(400).json({ error: 'User not found.' });
    }

   
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({ error: 'Invalid password.' });
    }

    
    const twoFACode = Math.floor(10000 + Math.random() * 90000); 
    users[email].twoFACode = twoFACode;
    console.log(`Generated 2FA Code for ${email}: ${twoFACode}`);

   
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    try {
        await transporter.sendMail({
            from: process.env.EMAIL,
            to: email,
            subject: 'Your 2FA Code',
            text: `Your 2FA code is: ${twoFACode}`,
        });

        res.json({ message: '2FA code sent to your email.' });
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ error: 'Error sending 2FA code.' });
    }
});


app.post('/verify-code', (req, res) => {
    const { email, code } = req.body;

    
    const user = users[email];
    if (!user) {
        return res.status(400).json({ error: 'User not found.' });
    }

   
    if (user.twoFACode === parseInt(code)) {
        user.twoFACode = null; 
        res.json({ message: 'Login successful!' });
    } else {
        res.status(401).json({ error: 'Invalid 2FA code.' });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});


app.get('/logged-in.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'logged-in.html'));
});
