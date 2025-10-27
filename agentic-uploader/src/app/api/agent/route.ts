import { NextResponse } from "next/server";
import { runAgent } from "@/lib/agent";
import { logger } from "@/lib/logger";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const result = await runAgent();
    return NextResponse.json(result);
  } catch (error: unknown) {
    logger.error("Agent run failed", { error });
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Agent run failed",
      },
      { status: 500 },
    );
  }
}
