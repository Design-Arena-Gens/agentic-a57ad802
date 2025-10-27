import "dotenv/config";
import cron from "node-cron";
import { runAgent } from "@/lib/agent";
import { logger } from "@/lib/logger";

const schedule = process.env.CRON_SCHEDULE || "0 * * * *";

logger.info(`Starting agent cron with schedule "${schedule}"`);

cron.schedule(schedule, async () => {
  logger.info("Cron tick -> running agent");
  try {
    const result = await runAgent();
    logger.info("Cron agent finished", { uploaded: result.uploaded, failed: result.failed });
  } catch (error) {
    logger.error("Cron agent failure", { error });
  }
});

logger.info("Cron scheduler active. Press Ctrl+C to exit.");
