const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

const getTokenFromHeaders = (req) => {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  return req.headers['x-access-token'];
};

const verifyToken = (req, res, next) => {
  const token = getTokenFromHeaders(req);
  if (!token) {
    return res.status(401).json({ message: 'Missing token' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

const requireAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const isAdmin = req.user.isAdmin || req.user.role === 'admin';
  if (!isAdmin) {
    return res.status(403).json({ message: 'Admin access required' });
  }

  return next();
};

module.exports = {
  verifyToken,
  requireAdmin
};
