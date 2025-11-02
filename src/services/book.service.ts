import { Prisma, PrismaClient } from '@prisma/client';

import { logger, PrismaConnection } from '../utils';

const prisma: PrismaClient = PrismaConnection.getClient();

export class BookService {
  static async create(data: Prisma.BookCreateInput) {
    try {
      return await prisma.book.create({
        data: data
      })
    } catch (error) {
      logger.error('Error creating book:', error);
      throw error;
    } 
  }

  static createMany(data: Prisma.BookCreateManyInput[]) {
    try {
      return prisma.book.createMany({
        data: data
      })
    } catch (error) {
      logger.error('Error creating many books:', error);
      throw error;
    }
  }

  static async update(where: Prisma.BookWhereUniqueInput, data: Prisma.BookUpdateInput) {
    try {
      return await prisma.book.update({
          where: where,
          data: data
        })
    } catch (error) {
      logger.error('Error updating book:', error);
      throw error;
    }
  }

  static async delete(where: Prisma.BookWhereUniqueInput) {
    try {
      return await prisma.book.delete({
          where: where
        })
    } catch (error) {
      logger.error('Error deleting book:', error);
      throw error;
    }
  }

  static async findUnique(where: Prisma.BookWhereUniqueInput) {
    try {
      return await prisma.book.findUnique({
          where: where
        })
    } catch (error) {
      logger.error('Error finding book:', error);
      throw error;
    }
  }

  static async findMany(where: Prisma.BookWhereInput, pagination: { page: number; limit: number }) {
    try {
      const [data, total] = await prisma.$transaction([
        prisma.book.findMany({
          where: where,
          skip: (pagination.page - 1) * pagination.limit,
          take: pagination.limit,
          orderBy: { updatedAt: 'desc' }
        }),
        prisma.book.count({
          where: where
        })
      ])
      const totalPages = Math.ceil(total / pagination.limit);
      return {
        data: data,
        page: pagination.page,
        perPage: pagination.limit,
        total: total,
        totalPages: totalPages
      }
    } catch (error) {
      logger.error('Error finding books:', error);
      throw error;
    }
  }
}