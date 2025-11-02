import { Request } from 'express';

export const getIpAddress = (req: Request) => {
  if (req.headers['x-forwarded-for'] && typeof req.headers['x-forwarded-for'] === 'string') {
    return req.headers['x-forwarded-for'].split(',')[0];
  }
  return undefined;
}

export const getUserAgent = (req: Request): string | null => {
  const userAgent = req.headers['user-agent'];
  return typeof userAgent === 'string' ? userAgent : null;
}

export class ErrorHandler extends Error {
  constructor(public statusCode: number, public message: string) {
    super();
    this.statusCode = statusCode;
    this.message = message;
  }
}