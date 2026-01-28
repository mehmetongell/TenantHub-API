import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'gizli_anahtar';
const EXPIRES_IN = '1d'; 

interface TokenPayload {
  userId: string;
  tenantId: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
};

export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    return null;
  }
};