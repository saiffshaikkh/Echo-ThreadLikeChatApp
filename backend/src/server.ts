import { logger } from "./lib/logger.js";
import { assertDatabaseConnection } from "./db/db.js";
import { createApp } from "./app.js";
import http from "node:http";
import dotenv from "dotenv";

dotenv.config();

async function bootstrap() {
  try {
    await assertDatabaseConnection();

    const app = createApp();
    const PORT = process.env.PORT || 3000;
    const server = http.createServer(app);
    server.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    logger.error("Failed To Start The Server", (err as Error).message);
    process.exit(1);
  }
}

bootstrap();
