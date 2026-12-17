# AI Comic Creator

> **EN:** Turn story ideas into multi-panel comics | **VI:** Chuyển ý tưởng thành truyện tranh
> **Target Users / Đối tượng:** Storytellers / Người viết truyện | **Group:** Dễ lan truyền | **Categories:** `Design, Writing`

Turn story ideas into multi-panel comics. Chuyển ý tưởng thành truyện tranh.

---

## When to Use / Khi nào sử dụng

- Có một ý tưởng câu chuyện, mẩu hội thoại hài hước hoặc tình huống đời thường và muốn chuyển thành truyện tranh nhiều khung hình.
- Gặp vấn đề **nhân vật bị biến đổi ngoại hình** qua từng khung hình khi vẽ bằng AI (đổi kiểu tóc, đổi màu áo, lệch nét mặt).
- Chưa biết cách chia nhịp (pacing), chọn góc máy (shot/angle), viết hiệu ứng âm thanh (SFX) hoặc sắp xếp thứ tự bong bóng thoại (reading order) cho dễ đọc trên điện thoại.
- Muốn chọn phong cách mỹ thuật phù hợp (Manga trắng đen, Webtoon màu Hàn Quốc, Slice-of-life nét mảnh, hoặc Chibi 4-panel).

## Workflow / Quy trình thực hiện

1. Bảng chọn Góc máy & Nhịp kể (Shot & Pacing Guide)
2. Nguyên tắc không làm (Guardrails)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-comic-creator/SKILL.md](./skills/ai-comic-creator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-comic-creator/references/templates.md](./skills/ai-comic-creator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-comic-creator.git
```

### Antigravity (Plugin)
Copy `ai-comic-creator/` into your plugins directory / Chép thư mục `ai-comic-creator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-comic-creator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-comic-creator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-comic-creator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-comic-creator/SKILL.md` and bilingual templates in `skills/ai-comic-creator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Có một ý tưởng câu chuyện, mẩu hội thoại hài hước hoặc tình huống đời thường và muốn chuyển thành truyện tranh nhiều khung hình"*
- *"Gặp vấn đề nhân vật bị biến đổi ngoại hình qua từng khung hình khi vẽ bằng AI (đổi kiểu tóc, đổi màu áo, lệch nét mặt)"*
- *"Chưa biết cách chia nhịp (pacing), chọn góc máy (shot/angle), viết hiệu ứng âm thanh (SFX) hoặc sắp xếp thứ tự bong bóng thoại (reading order) cho dễ đọc trên điện thoại"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
