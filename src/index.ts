import { Server } from './models';
import { PrismaConnection } from './utils';

try {
  new Server().listen();
  process.on('SIGINT', async () => {
    await PrismaConnection.disconnect();
    process.exit(0);
  })
  process.on('SIGTERM', async () => {
    await PrismaConnection.disconnect();
    process.exit(0);
  })
} catch (e) {
  console.log(e);
  process.exit(1);
}