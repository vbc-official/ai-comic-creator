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
