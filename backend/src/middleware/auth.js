import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/User.js';

/**
 * JWT Authentication Middleware
 * Validates bearer token in the Authorization header.
 * Attaches decoded user to req.user.
 */
export async function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Format: Bearer <token>

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, env.JWT_ACCESS_SECRET);
    const user = await User.findById(decoded.userId).select('-refreshToken');
    if (!user) {
      return res.status(401).json({ error: 'User not found or deactivated' });
    }
    req.user = user;
    next();
  } catch (error) {
    // If expired or invalid, client will hit /auth/refresh with refresh token
    return res.status(401).json({ error: 'Token expired or invalid', code: 'TOKEN_EXPIRED' });
  }
}
