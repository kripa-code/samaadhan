import { Request, Response, NextFunction } from 'express';
import { postSchema } from '../validators/postValidator';

export const validatePost = (req: Request, res: Response, next: NextFunction) => {
  const { error } = postSchema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      message: 'Validation error',
      details: error.details.map(detail => detail.message)
    });
  }
  
  next();
};
