import { NextFunction, Request, Response } from 'express';
import { PrismaClientKnownRequestError, PrismaClientValidationError } from '@prisma/client/runtime/library';

  import { logger, getExtraParams, ErrorHandler } from '../../utils';

  export const errorHandler = (err: Error, req: Request, res: Response, _next: NextFunction): any => {
    logger.error(err.message, getExtraParams(req));
    if (err instanceof PrismaClientKnownRequestError ||
        err instanceof PrismaClientValidationError) {
      return res.status(500).json({
        error: {
          message: 'Database operation error'
        }
      })
    }
    if (err instanceof ErrorHandler) {
      if(err.statusCode === 400){
        return res.status(400).json(err);
      }
      return res.status(err.statusCode).json({
        error: {
          message: err.message
        }
      })
    }
    return res.status(500).json({
      error: {
        code: 50000,
        message: 'Internal server error'
      }
    })
  }