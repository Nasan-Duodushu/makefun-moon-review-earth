import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I have watched you for four billion years. My review: great oceans, one loud neighbour, and you never look up.";

class MoonReview {
  private readonly line: string;

  constructor(line: string) {
    this.line = line;
  }

  private isOneLine(text: string): boolean {
    return !text.includes("\n") && text.trim().length > 0;
  }

  render(): string {
    if (!this.isOneLine(this.line)) {
      throw new Error("entry must be a single non-empty line");
    }
    if (this.line.length > 140) {
      throw new Error(`entry is ${this.line.length} chars, over the 140 limit`);
    }
    return this.line + "\n";
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const entry = new MoonReview(LINE).render();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry.trim());
