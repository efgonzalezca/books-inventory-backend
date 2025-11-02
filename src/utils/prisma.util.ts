import { PrismaClient } from '@prisma/client';

export class PrismaConnection {
  private static instance: PrismaConnection;
  private static prisma: PrismaClient | null = null;

  private constructor() {}

  static getInstance(): PrismaConnection {
    if (!PrismaConnection.instance) {
      PrismaConnection.instance = new PrismaConnection();
    }
    return PrismaConnection.instance;
  }

  static getClient(): PrismaClient {
    if (!this.prisma) {
      this.prisma = new PrismaClient({});
    }
    return this.prisma;
  }

  static async disconnect(): Promise<void> {
    if (this.prisma) {
      await this.prisma.$disconnect();
      this.prisma = null;
    }
  }
}