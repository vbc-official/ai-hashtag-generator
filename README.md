# AI Hashtag Generator

> **EN:** Generate tiered niche, broad, and branded hashtag sets for maximum organic reach | **VI:** Tạo bộ hashtag phân tầng theo ngách, xu hướng và thương hiệu tối ưu hiển thị
> **Target Users / Đối tượng:** Social Creators, Brands / Người làm nội dung, Thương hiệu | **Group:** Global Bilingual | **Categories:** `Marketing, Writing`

Generate tiered niche, broad, and branded hashtag sets for maximum organic reach. Tạo bộ hashtag phân tầng theo ngách, xu hướng và thương hiệu tối ưu hiển thị.

---

## When to Use / Khi nào sử dụng

- **English:**
- Preparing hashtag sets for TikTok, Instagram Reels/Posts, LinkedIn, YouTube Shorts, or Shopee/e-commerce listings.
- Auditing an existing hashtag list to remove overly generic spam tags or shadowbanned terms.
- Creating a branded campaign hashtag and community tag system for a product launch or seasonal promo.
- Tailoring bilingual hashtag mixes for cross-border or local + global audiences.

## Workflow / Quy trình thực hiện

1. **Apply the 3-Tier Hashtag Ladder (Phân tầng theo thang 3 cấp độ):**
2. **Enforce Platform Quantity Limits (Tuân thủ giới hạn từng nền tảng):**
3. **Screen for Banned, Broken, & Spam Tags (Lọc bỏ thẻ cấm & thẻ rác):**
4. **Format for Easy Copy-Paste & Rotation (Đóng gói dễ sao chép & xoay vòng):**
5. **Placement & Bilingual Strategy (Vị trí đặt thẻ & chiến lược song ngữ):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-hashtag-generator/SKILL.md](./skills/ai-hashtag-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-hashtag-generator/references/templates.md](./skills/ai-hashtag-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-hashtag-generator.git
```

### Antigravity (Plugin)
Copy `ai-hashtag-generator/` into your plugins directory / Chép thư mục `ai-hashtag-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-hashtag-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-hashtag-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-hashtag-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-hashtag-generator/SKILL.md` and bilingual templates in `skills/ai-hashtag-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"English:"*
- *"Preparing hashtag sets for TikTok, Instagram Reels/Posts, LinkedIn, YouTube Shorts, or Shopee/e-commerce listings"*
- *"Auditing an existing hashtag list to remove overly generic spam tags or shadowbanned terms"*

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
