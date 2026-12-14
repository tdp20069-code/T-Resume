# T简历 / T-Resume

**专为首次找实习的在校生与简历新手打造的免费开源、纯本地离线优先、中英双语跨端简历制作工具（支持 Windows / Android / iOS / Web）。**

> **Local-first, zero-account, bilingual (中文 / English) resume builder with beginner STAR coaching, major-specific checks, and optional BYOK AI rewriting.**

---

## 为什么做 T简历？（核心设计亮点）

大多数简历新手在找第一份实习时面临三个痛点：**“不知道写什么、写出来像流水账、用 Word 排版一改就乱”**。T简历通过「结构化填表 + 实时 A4 排版 + 专业筛选规则校验 + 自带密钥 AI」一次性解决：

| 能力维度 | 具体实现 |
| :--- | :--- |
| **零账号、纯本地隐私优先** | 无注册登录墙，草稿与证件照仅存在本地设备；一键导出/导入 `.tresume.json` 数据包，实现 Windows 与手机间跨端同步。 |
| **3 步新手向导 + 双骨架** | 支持「校招/实习骨架」（教育置顶）与「社招骨架」（核心优势+工作经历置顶）；零实习自动隐藏空白实习模块，优先突出项目与校园经历。 |
| **8 大专业专属优化** | 覆盖技术、产品、运营、设计、**法学/法律**、**会计/财务/审计**、**金融/经济**、通用职能；内置专属模块标题、强动词库、范例句与离线体检（如法考进度/CPA科目/检索工具/作品集检查）。 |
| **7 套 ATS 友好单页模板** | 通用极简、技术清晰、商科干练、法学学术、现代双栏、清新校园、高密精炼；支持一寸/微圆角/圆形证件照及「舒展 / 标准 / 紧凑」三档密度一键控页。 |
| **BYOK AI 文案辅助（完全自选）** | 自带 API Key（DeepSeek / 通义千问 / Kimi / Gemini / OpenAI / 本地 Ollama），浏览器直连模型、密钥绝不随简历 JSON 导出泄露；提供大白话转 STAR、一键浓缩、中英互译、去水词强化及「先对比再采纳」。 |
| **5 秒导出自检 + 矢量 PDF** | 导出前核对文件名、单页占比与“灵魂一问”；Web 端支持浏览器打印导出，Windows 桌面版通过 Electron `printToPDF` 原生直出 A4 矢量 PDF（链接可点击、文本可选中）。 |

---

## 跨端架构 (Architecture)

```mermaid
flowchart LR
  Core["React + TypeScript + Vite Core\n(A4 Templates · Health Check · BYOK AI · i18n)"]
  Core --> Web["Web Demo (GitHub Pages)"]
  Core --> Win["Windows Desktop (.exe)\nElectron + Native printToPDF"]
  Core --> Android["Android App (Capacitor)"]
  Core --> IOS["iOS App (Capacitor + GitHub macOS CI)"]
```

---

## 本地运行与打包 (Build & Run)

```bash
cd D:\T-Resume
npm install --cache D:\T-Resume\.npm-cache

# 1. 启动网页端开发预览
npm run dev

# 2. 本地打包 Windows 免安装便携版 (.exe)
npm run electron:build

# 3. 同步静态产物至 Android / iOS 原生工程
npm run cap:sync
```

> 仓库已内置 `.github/workflows/deploy-pages.yml` 与 `.github/workflows/release-multiplatform.yml`，推送至 GitHub 后无需本地 Mac 即可自动构建 Windows `.exe`、Android `.apk` 与 iOS `.app` 并发布 Web 在线体验版。

---

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。欢迎用于个人学习、修改与求职作品集展示。
