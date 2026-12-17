import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-hashtag-generator",
  "title": "AI Hashtag Generator - Generate tiered niche, broad, and branded hashtag sets for maximum organic reach | Tạo bộ hashtag phân tầng theo ngách, xu hướng và thương hiệu tối ưu hiển thị",
  "description": "Generate tiered niche, broad, and branded hashtag sets for maximum organic reach. Tạo bộ hashtag phân tầng theo ngách, xu hướng và thương hiệu tối ưu hiển thị. Target: Social Creators, Brands / Người làm nội dung, Thương hiệu.",
  "prompts": [
    "English:",
    "Preparing hashtag sets for TikTok, Instagram Reels/Posts, LinkedIn, YouTube Shorts, or Shopee/e-commerce listings",
    "Auditing an existing hashtag list to remove overly generic spam tags or shadowbanned terms"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
