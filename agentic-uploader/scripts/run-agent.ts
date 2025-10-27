import "dotenv/config";
import { runAgent } from "@/lib/agent";
import { logger } from "@/lib/logger";

async function main() {
  try {
    const result = await runAgent();

    logger.info("Agent completed", {
      processed: result.processed,
      uploaded: result.uploaded,
      scheduled: result.scheduled,
      failed: result.failed,
    });

    if (result.messages.length) {
      for (const message of result.messages) {
        logger.info(message);
      }
    }
  } catch (error) {
    logger.error("Agent failed", { error });
    process.exitCode = 1;
  }
}

void main();
