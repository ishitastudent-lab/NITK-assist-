const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma'); 

router.post('/register', async (req, res) => {
    try {
        const { email, password, role } = req.body;

        const validRoles = ['student', 'admin'];
        if (role && !validRoles.includes(role)) {
            return res.status(400).json({ message: "Role must be 'student' or 'admin'" });
        }

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return res.status(400).json({ message: "Email already registered" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                role: role || 'student' // Defaulting to student if not specified
            }
        });

        res.status(201).json({ message: "User created", id: newUser.id });
    } catch (error) {
        res.status(500).json({ message: "Registration error", error: error.message });
    }
});


router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(401).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

        const token = jwt.sign(
            { id: user.id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '2h' }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Login error", error: error.message });
    }
});

module.exports = router;