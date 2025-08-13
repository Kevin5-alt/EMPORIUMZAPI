const bcrypt = require('bcryptjs');
const User = require('../models/User');
const generateCode = require('../generateCode');

exports.sendCode = async (req, res, next) => {
  try {
    const { emailOrPhone, name } = req.body;
    let user = await User.findOne({ emailOrPhone });
    if (!user) user = new User({ name, emailOrPhone });

    const code = generateCode();
    const expiresAt = new Date(Date.now() + parseInt(process.env.CODE_EXPIRES_MIN) * 60000);
    user.verificationCodes.push({ code, expiresAt });
    await user.save();

    // enviar código real por SMS/email
    res.json({ message: 'Código enviado' });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { emailOrPhone, verificationCode, password } = req.body;
    const user = await User.findOne({ emailOrPhone });
    if (!user) return res.status(400).json({ error: 'Usuario no encontrado' });

    const entry = user.verificationCodes.find(e =>
      e.code === verificationCode && e.expiresAt > Date.now()
    );
    if (!entry) return res.status(400).json({ error: 'Código inválido o expirado' });

    if (!user.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Contraseña incorrecta' });

    user.verificationCodes = [];
    await user.save();

    res.json({
      message: 'Login exitoso',
      user: {
        id: user._id,
        name: user.name,
        emailOrPhone: user.emailOrPhone
      }
    });
  } catch (error) {
    next(error);
  }
};
