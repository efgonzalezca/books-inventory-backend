import { json, Router } from 'express';

import { createBook, deleteBook, getBooks, updateBook } from '../controllers';
import { validatorHandler } from '../middlewares';

export const router: Router = Router();

router.get(
  '/',
  validatorHandler('readBooks', 'query'),
  getBooks
)

router.post(
  '/',
  json(),
  validatorHandler('createBook', 'body'),
  createBook
)

router.put(
  '/:id',
  json(),
  validatorHandler('updateBook', 'body'),
  updateBook
)

router.delete(
  '/:id',
  deleteBook
)