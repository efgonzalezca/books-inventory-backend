import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

import { requestProperty, validateSchema } from '../../types';
import { createAndUpdateBookDto, readBooksDto } from './../../dtos';
import { logger } from '../../utils';

const schemas: Record<validateSchema, { schema: Joi.ObjectSchema }> = {
  readBooks: { schema: readBooksDto },
  createBook: {schema: createAndUpdateBookDto},
  updateBook: {schema: createAndUpdateBookDto}
}

export const validatorHandler = (schema: validateSchema, property: requestProperty) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = (req as any)[property];
      await schemas[schema].schema.validateAsync(data, { abortEarly: false });
      next();
    } catch (err: any) {
      const errors: Record<string, string[]> = {};
      if (err.details) {
        for (const detail of err.details) {
          const key = detail.path[0];
          const message = detail.message;
          if (!errors[key]) {
            errors[key] = [];
          }
          errors[key].push(message);
        }
      }
      logger.error(`Validation error: ${ JSON.stringify({errors}) }`);
      res.status(400).json({ errors });
    }
  }
}