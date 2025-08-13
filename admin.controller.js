const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

exports.login = async (req, res, next) => {
  try {
    const { adminId, password } = req.body;
    const admin = await Admin.findOne({ adminId });
    if (!admin) return res.status(400).json({ error: 'Administrador no encontrado' });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(401).json({ error: 'Contraseña incorrecta' });

    res.json({ message: 'Admin login exitoso' });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await require('../models/User').find()
      .select('name emailOrPhone createdAt');
    res.json(users);
  } catch (err) {
    next(err);
  }
  const token = jwt.sign(
  { role: 'admin', adminId },
  process.env.JWT_SECRET,      // este secreto debe coincidir con.env
  { expiresIn: process.env.JWT_EXPIRES_IN }
  );
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await require('./models/User')
      .findById(req.params.userId)
      .select('name emailOrPhone createdAt');
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};
