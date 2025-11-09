const jwt = require('jsonwebtoken');
 require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

const createToken = (user) => {
  return jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, {
    expiresIn: '1d', 
  });
};

const getUserFromToken = (token) => {
  if (!token) return null;
  const tokenValue = token.split(' ')[1];
  if (!tokenValue) return null;

  try {
    return jwt.verify(tokenValue, JWT_SECRET);
  } catch (error) {
    return null; 
  }
};

const authGuard = (context) => {
  if (!context.user) {
    throw new Error('UNAUTHENTICATED: You must be logged in.');
  }
};
module.exports = { createToken, getUserFromToken, authGuard };