# T简历 / T-Resume — 个人作品集简历写法与面试话术参考

你可以直接把本项目写进自己的实习或校招简历中，下面为你整理好了 **中文 / 英文可直接套用的 STAR 经历条目** 与 **面试高频追问回答思路**（请按自己实际参与与理解情况微调）。

---

## 一、中文简历写法示范（项目经历模块）

**T简历（T-Resume）—— 跨端本地双语简历制作工具** · 独立发起与产品/前端落地（开源项目）  
*技术栈与平台*：`React · TypeScript · Tailwind CSS · Electron · Capacitor · GitHub Actions`

* **【新手痛点拆解与引导设计】** 针对在校生首次写简历“空白恐惧、流水账、Word 排版易乱”的痛点，设计 3 步引导流与「校招/社招」双骨架，支持零实习经历自动降级强化项目与校园模块，配合 **8 大专业专属体检规则**（覆盖法学、财会审计、金融、技术等）与 **7 套单页防溢出模板**。
* **【像素级 A4 排版与矢量导出】** 基于 CSS 密度令牌与 `ResizeObserver` 实现实时 A4 单页填充率测算及超页预警，利用 `@media print` 与 Electron `printToPDF` 输出文本可选中、外链可点击的标准矢量 PDF，解决传统截图/Word 换端错位问题。
* **【纯本地隐私与 BYOK AI 架构】** 采用无后端纯本地存储与 `.json` 跨端数据流转方案；集成兼容 OpenAI 协议的自带密钥（BYOK）AI 润色模块（支持 DeepSeek、通义千问、Kimi、本地 Ollama），实现密钥与简历数据物理隔离及“对比微调后再采纳”交互。
* **【单代码库三端交付与 CI/CD】** 通过 Vite 统一构建内核，结合 Electron 打包 Windows 便携 `.exe`、Capacitor 接入 Android / iOS 原生工程，并编写 GitHub Actions 实现零 Mac 环境下三端自动构建与 Pages 在线演示发布。

---

## 二、English Resume Bullets (Projects Section)

**T-Resume — Local-First Cross-Platform Resume Builder** · Creator & Solo Lead (Open Source)  
`React · TypeScript · Tailwind CSS · Electron · Capacitor · GitHub Actions`

* Designed a beginner-oriented 3-step onboarding flow, Campus vs. Experienced layout skeletons, and 8 major-specific offline health checks (Law, Accounting, Finance, Tech, etc.) paired with 7 ATS-friendly single-page A4 templates.
* Engineered live A4 overflow detection via `ResizeObserver` and density CSS tokens, delivering crisp text-selectable vector PDFs with clickable hyperlinks across both browser print and Electron native `printToPDF`.
* Built a zero-server BYOK AI assistant supporting OpenAI-compatible APIs (DeepSeek, Qwen, Gemini, local Ollama) with isolated local key storage and non-destructive diff-and-adopt rewriting.
* Configured multi-platform delivery from a single codebase using Electron (Windows portable `.exe`), Capacitor (Android & iOS), and GitHub Actions CI/CD for automated cross-OS builds and GitHub Pages hosting.

---

## 三、面试官可能会问你的 3 个问题（如何作答）

1. **“为什么不做账号登录和云端数据库，而做纯本地存储？”**
   * 回答要点：简历包含手机号、邮箱、证件照和过往经历，求职者对隐私非常敏感；纯本地存储实现了**零后端运维成本、秒开离线可用、个人隐私零泄露**，再配合标准 `.tresume.json` 导出导入，依然能解决 Windows 电脑写完传到手机微调的跨端刚需。
2. **“为什么接入 AI 要用 BYOK（用户自带 Key）模式，而不是自己接一个后端免费给用户用？”**
   * 回答要点：作为免费开源的个人项目，直接内置公共 Key 面临账单失控和接口滥用风险；BYOK 模式让用户直连 DeepSeek / 通义千问 / 本地 Ollama，既保护隐私（请求不经过第三方服务器、Key 绝不随 JSON 导出泄露），又用 3 步向导和一键测试连接降低了小白配置门槛。
3. **“你怎么保证 7 套模板导出 PDF 时格式不乱、文字能被企业招聘系统（ATS）解析？”**
   * 回答要点：摒弃把简历转成 Canvas 图片再塞进 PDF 的做法（会导致 ATS 无法识别文字且放大模糊），坚持使用纯 DOM + `@page A4` + Electron `printToPDF` 矢量输出，所有字体、加粗和超链接都是真实矢量文本；同时通过禁用自由拖拽画布、采用锁定网格 + 三档密度控制，从机制上保证单页不乱版。
