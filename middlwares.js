const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');

async function authenticateAdmin(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    return res.status(401).json({ error: 'Credenciales requeridas' });
  }

  const [adminId, password] = Buffer
    .from(auth.split(' ')[1], 'base64')
    .toString()
    .split(':');

  const admin = await Admin.findOne({ adminId });
  if (!admin) return res.status(401).json({ error: 'Administrador no encontrado' });

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) return res.status(401).json({ error: 'Contraseña incorrecta' });

  req.admin = admin;
  next();
}

module.exports = { authenticateAdmin };
