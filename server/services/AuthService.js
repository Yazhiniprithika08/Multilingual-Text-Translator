const db = require('../database/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET_KEY = process.env.JWT_SECRET || 'super_secret_dev_key';

const AuthService = {
    // Register a new user
    register: async (username, email, password) => {
        // Check if user exists (by email or name)
        const [existingUsers] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUsers.length > 0) {
            throw new Error('Email already registered');
        }

        const hashedPassword = bcrypt.hashSync(password, 10);

        try {
            const [result] = await db.query('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)', [username, email, hashedPassword]);
            return { id: result.insertId, username, email };
        } catch (err) {
            if (err.code === 'ER_DUP_ENTRY') throw new Error('Username or Email already exists');
            throw err;
        }
    },

    // Login user
    login: async (identifier, password) => {
        const [users] = await db.query('SELECT * FROM users WHERE name = ? OR email = ?', [identifier, identifier]);
        const user = users[0];

        if (!user) {
            throw new Error('Invalid credentials');
        }

        const isValid = bcrypt.compareSync(password, user.password_hash);
        if (!isValid) {
            throw new Error('Invalid credentials');
        }

        const token = jwt.sign({ id: user.id, username: user.name, role: user.role }, SECRET_KEY, { expiresIn: '7d' });
        return { token, user: { id: user.id, username: user.name, role: user.role } };
    },

    // Standalone verification for optional auth
    verify: (token) => {
        return jwt.verify(token, SECRET_KEY);
    },

    // Verify token middleware
    verifyToken: (req, res, next) => {
        const token = req.headers['authorization'];
        if (!token) {
            return res.status(403).json({ error: 'No token provided' });
        }

        try {
            // "Bearer <token>"
            const cleanToken = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;
            const decoded = jwt.verify(cleanToken, SECRET_KEY);
            req.user = decoded;
            next();
        } catch (err) {
            return res.status(401).json({ error: 'Unauthorized' });
        }
    }
};

module.exports = AuthService;
