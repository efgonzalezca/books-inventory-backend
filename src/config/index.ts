import 'dotenv/config';
import * as env from 'env-var';

export default {
  api: {
    prefix: '/api',
  },
  port: env.get('PORT').required().asPortNumber(),
  logFile: env.get('LOG_FILE').required().asString(),
}