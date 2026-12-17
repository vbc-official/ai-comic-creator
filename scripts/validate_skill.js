#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-comic-creator",
  "title": "AI Comic Creator - Turn story ideas into multi-panel comics | Chuyển ý tưởng thành truyện tranh",
  "description": "Turn story ideas into multi-panel comics. Chuyển ý tưởng thành truyện tranh. Target: Storytellers / Người viết truyện.",
  "prompts": [
    "Có một ý tưởng câu chuyện, mẩu hội thoại hài hước hoặc tình huống đời thường và muốn chuyển thành truyện tranh nhiều khung hình",
    "Gặp vấn đề nhân vật bị biến đổi ngoại hình qua từng khung hình khi vẽ bằng AI (đổi kiểu tóc, đổi màu áo, lệch nét mặt)",
    "Chưa biết cách chia nhịp (pacing), chọn góc máy (shot/angle), viết hiệu ứng âm thanh (SFX) hoặc sắp xếp thứ tự bong bóng thoại (reading order) cho dễ đọc trên điện thoại"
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
