import { BookService } from '../services';
import books from '../data/books.json';
import { logger, PrismaConnection } from '../utils';

async function main() {
  await BookService.createMany(books);
  logger.info('Books seeded!');
}

main()
  .then(() => logger.info('Seeding completed successfully'))
  .catch((e) => logger.error(e))
  .finally(async () => await PrismaConnection.disconnect());
