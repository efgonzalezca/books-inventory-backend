import { NextFunction, Request, Response } from 'express';

import { BookService } from '../../services';
import { ErrorHandler, getExtraParams, logger } from '../../utils';

export const getBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit } = <{page: string, limit: string}><unknown>req.query;
    const books = await BookService.findMany({}, { page: parseInt(page), limit: parseInt(limit) });
    logger.info('Books retrieved successfully', getExtraParams(req));
    return res
      .status(200)
      .json(books)
  } catch(err) {
    return next(err);
  }
}

export const createBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, author, price, stockQuantity } = req.body;
    const bookCreated = await BookService.create({
      title: title,
      author: author,
      price: parseFloat(price),
      stockQuantity: parseInt(stockQuantity)
    })
    logger.info(`Book created successfully with ID: ${ bookCreated.id }`, getExtraParams(req));
    return res
      .status(201)
      .json({
        message: `Book created successfully with ID: ${ bookCreated.id }`
      })
  } catch(err) {
    return next(err);
  }
}

export const updateBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { title, author, price, stockQuantity } = req.body;
    const bookToUpdate = await BookService.findUnique({ id: id });
    if (!bookToUpdate) {
      throw new ErrorHandler(404, `Book with ID: ${ id } not found`);
    }
    const bookUpdated = await BookService.update({ id: id }, {
      title: title,
      author: author,
      price: parseFloat(price),
      stockQuantity: parseInt(stockQuantity)
    });
    logger.info(`Book updated successfully with ID: ${ bookUpdated.id }`, getExtraParams(req));
    return res
      .status(200)
      .json({
        message: `Book updated successfully with ID: ${ bookUpdated.id }`
      })
  } catch(err) {
    return next(err);
  }
}

export const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const bookToDelete = await BookService.findUnique({ id: id });
    if (!bookToDelete) {
      throw new ErrorHandler(404, `Book with ID: ${ id } not found`);
    }
    await BookService.delete({ id: id });
    logger.info(`Book deleted successfully with ID: ${ id }`, getExtraParams(req));
    return res
      .status(200)
      .json({
        message: `Book deleted successfully with ID: ${ id }`
      })
  } catch(err) {
    return next(err);
  }
}