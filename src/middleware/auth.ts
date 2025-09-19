import type { Request, Response, NextFunction } from 'express';
const jwt = require('jsonwebtoken');

interface JwtPayload {
  id: string;
  role: 'citizen' | 'contractor' | 'admin';
}

const authenticateJwt = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'No token provided' });

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err: any, decoded: any) => {
    if (err || !decoded) return res.status(401).json({ message: 'Invalid Token' });
    req.user = decoded as JwtPayload;
    next();
  });
};

module.exports = {
  authenticateJwt,
};

module.exports = {
  authenticateJwt,
};
