import type { Request, Response, NextFunction } from 'express';
import { ContactService } from '../services/contactService.js';
import type { ValidatedContactData } from '../validators/contactValidator.js';

export const submitContact = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const payload = req.body as ValidatedContactData;
    const result = await ContactService.createContactMessage(payload);

    res.status(201).json({
      success: true,
      message: 'Your message has been received and saved successfully.',
      data: {
        id: result.id,
        createdAt: result.createdAt,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error: unknown) {
    next(error);
  }
};

export default { submitContact };

