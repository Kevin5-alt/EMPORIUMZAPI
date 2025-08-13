const router = require('express').Router();
const {
  login,
  getAllUsers,
  getUserById
} = require('../controllers/admin.controller');
const adminAuth = require('../authMid')
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
require('dotenv').config();

router.post(
  '/login',
  [
    body('adminId').notEmpty().withMessage('adminId es obligatorio'),
    body('password').notEmpty().withMessage('password es obligatorio')
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { adminId, password } = req.body;
    const { ADMIN_ID, ADMIN_PASSWORD, JWT_SECRET, JWT_EXPIRES_IN } = process.env;

    if (adminId !== ADMIN_ID || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Credenciales válidas → generamos JWT
    const token = jwt.sign(
      { role: 'admin', adminId },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({ message: 'Login exitoso', token });
  }
);
router.get('/users', adminAuth, getAllUsers)
router.get('/users/:userId', adminAuth, getAllUsers)

module.exports = router;
