import { Application, Router } from 'express';

import config from '../../config';
import { router as booksRouter } from './books.route';
import { router as statusRouter } from './status.route';

export const routerApi: Function = (app: Application) => {
  const router = Router();
  app.use(config.api.prefix, router);
  router.use('/books', booksRouter);
  router.use('/status', statusRouter);
}