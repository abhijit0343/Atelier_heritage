import { Router } from 'express';
import {
  googleLogin,
  sendOtp,
  verifyOtp,
  refreshToken,
  logout,
  getProfile,
} from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();

router.post('/google', googleLogin);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.post('/refresh', refreshToken);
router.post('/logout', logout);
router.get('/profile', authenticateToken, getProfile);

export default router;
