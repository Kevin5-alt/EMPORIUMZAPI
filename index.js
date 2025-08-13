require('dotenv').config();
const express = require('express');
const connectDB = require('./db');
const adminAuth = require('./authMid');


const app = express();
app.use(express.json());

connectDB();

app.use('/api/users', require('./routes/user.routes'));
app.use('/api/admins', require('./routes/admin.routes'));
app.use('/api/promotions', require('./routes/promotion.routes'));

// Rutas protegidas de administrador
app.use('/api/admin/protected', adminAuth, (req, res) => {
  res.json({ message: `Hola ${req.admin.adminId}, eres admin y accediste correctamente.` });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Error interno' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
