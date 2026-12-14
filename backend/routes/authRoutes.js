const router = require('express').Router();
const rateLimit = require('express-rate-limit');
const auth = require('../middleware/auth');
const c = require('../controllers/authController');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, limit: 30,
  message: { success: false, message: 'Too many attempts. Try again later.' },
});
router.post('/register', limiter, c.register);
router.post('/login', limiter, c.login);
router.get('/profile', auth, c.profile);
module.exports = router;
