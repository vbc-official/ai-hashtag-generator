#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
