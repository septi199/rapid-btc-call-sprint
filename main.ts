// Rapid BTC Call Sprint — one committed Bitcoin price call.
//
// Market read (5 Dec 2026): Bitcoin flushed to an intraday low near
// $41,500, down ~15% in 24h on roughly $3.8B of forced selling. A flush
// that violent exhausts sellers fast, so the call is a sharp relief
// bounce, not a new leg down. The line is assembled from fixed parts and
// guarded to stay inside the 160-character cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIRECTION = "Bitcoin bounces to $48,000 within 48 hours";
const SIGNAL =
  "the $41,500 flash-crash low holds and $3.8B of forced selling exhausts into oversold buyers.";

function buildCall(): string {
  return `${DIRECTION} — ${SIGNAL}`;
}

function main(): void {
  const call = buildCall();
  if (call.length > 160 || call.trim().length === 0) {
    throw new Error(`call length ${call.length} is outside the 1-160 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), call + "\n", "utf8");
}

main();
