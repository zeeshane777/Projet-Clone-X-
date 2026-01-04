const jwt = require('jsonwebtoken');
const ENV = require('../config/env');

const verifyToken = (req, res, next) => {
  const token = req.cookies.access_token;
  if (!token) return res.status(401).json({ message: 'access denied' });

  jwt.verify(token, ENV.TOKEN, (err, utilisateur) => {
    if (err) return res.status(403).json({ message: 'token not valid' });
    req.auth = utilisateur;
    next();
  });
};

module.exports = verifyToken;
