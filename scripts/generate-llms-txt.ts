import { writeFileSync } from "node:fs";
import { join } from "node:path";

import {
  buildAiTxt,
  buildLlmsFullTxt,
  buildLlmsTxt,
} from "../lib/llms-corpus";

const publicDir = join(process.cwd(), "public");

writeFileSync(join(publicDir, "llms.txt"), buildLlmsTxt(), "utf-8");
writeFileSync(join(publicDir, "llms-full.txt"), buildLlmsFullTxt(), "utf-8");
writeFileSync(join(publicDir, "ai.txt"), buildAiTxt(), "utf-8");

console.log("Generated public/llms.txt, public/llms-full.txt, public/ai.txt");
