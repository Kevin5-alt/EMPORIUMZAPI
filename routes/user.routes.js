const router = require('express').Router();
const { sendCode, login } = require('../controllers/user.controller');

router.post('/send-code', sendCode);
router.post('/login', login);

module.exports = router;
