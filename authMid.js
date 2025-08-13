const jwt = require('jsonwebtoken');
require('dotenv').config();


function authenticateAdmin(req, res, next) {
  console.log('req.headers:', req.headers);
  const token = req.headers.token;
  // ...
}

module.exports = function adminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  } 
  const token = authHeader.split(' ')[1];  // extrae la parte después de "Bearer 
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== 'admin') {
      return res.status(403).json({ error: 'Acceso restringido a administradores' });
    }
    req.admin = { adminId: payload.adminId };
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido o expirado' });
  }
};
