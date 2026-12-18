
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const Task = require('./models/Task');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const jwt = require('jsonwebtoken');

// Middleware
app.use(cors());
app.use(express.json());

// Validation patterns
const gmailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9]).{8,}$/;

// Authentication Middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Access denied. No token provided.'
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        return res.status(403).json({
            message: 'Invalid or expired token'
        });
    }
}

// Home Route
app.get('/', (req, res) => {
    res.send('Task Manager Backend is running!');
});

// GET ALL TASKS
app.get('/api/tasks', authenticateToken, async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user.id
        });

        res.json(tasks);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// CREATE TASK
app.post('/api/tasks', authenticateToken, async (req, res) => {
    try {
        const title = req.body.title;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: 'Task title is required.'
            });
        }

        const task = new Task({
            title: title.trim(),
            user: req.user.id
        });

        const savedTask = await task.save();

        res.status(201).json(savedTask);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPDATE TASK
app.put('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json(task);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE TASK
app.delete('/api/tasks/:id', authenticateToken, async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// SIGNUP
app.post('/api/auth/signup', async (req, res) => {
    try {
        let { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Please provide username, email and password.'
            });
        }

        username = username.trim();
        email = email.trim().toLowerCase();

        // Gmail validation
        if (!gmailPattern.test(email)) {
            return res.status(400).json({
                message: 'Only Gmail addresses are allowed.'
            });
        }

        // Password validation
        if (!passwordPattern.test(password)) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters, one uppercase letter, one lowercase letter and one number.'
            });
        }

        // Check existing user
        const existingUser = await User.findOne({
            $or: [
                { email },
                { username }
            ]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Username or email already exists.'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: 'User registered successfully.',
            user: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// LOGIN
app.post('/api/auth/login', async (req, res) => {
    try {
        let { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required.'
            });
        }

        email = email.trim().toLowerCase();

        // Gmail validation
        if (!gmailPattern.test(email)) {
            return res.status(400).json({
                message: 'Please use a valid Gmail address.'
            });
        }

        // Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid credentials.'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid credentials.'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login successful.',
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// START SERVER
const PORT = 5000;

mongoose.connect(process.env.MONGODB_URI, {
    dbName: 'taskmanager'
})
.then(() => {
    console.log('MongoDB Connected Successfully');
    console.log('Connected Database:', mongoose.connection.name);

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
});
