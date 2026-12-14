const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  const deny = (message) => res.status(401).json({ success: false, message });
  if (scheme !== 'Bearer' || !token) return deny('Authentication token required');
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] }).sub;
  } catch {
    return deny('Invalid or expired token');
  }
  next();
};
