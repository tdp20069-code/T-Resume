import type { AiActionResult, AiActionType, AiConfig, AiProviderPreset } from '../types/ai';
import type { ResumeLang, RoleTrack, UILang } from '../types/resume';

const AI_CONFIG_STORAGE_KEY = 't_resume_ai_config_v1';

export interface AiPresetMeta {
  id: AiProviderPreset;
  label: string;
  baseUrl: string;
  defaultModel: string;
  requiresKey: boolean;
  docsUrl?: string;
  costTip: Record<UILang, string>;
  steps: Record<UILang, string[]>;
  hint: Record<UILang, string>;
}

export const AI_PROVIDER_PRESETS: AiPresetMeta[] = [
  {
    id: 'deepseek',
    label: 'DeepSeek',
    baseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    requiresKey: true,
    docsUrl: 'https://platform.deepseek.com/api_keys',
    costTip: {
      zh: '国内直连 · 充 1–5 元即可润色上百份简历（新手最推荐）',
      en: 'Low-cost direct access — $1–2 covers hundreds of resume rewrites',
    },
    steps: {
      zh: [
        '点击右侧「前往官网获取 Key ↗」，使用微信或手机号登录 DeepSeek 开放平台；',
        '进入「API keys」页面，点击「创建 API key」，随便起个名字（如 T简历）；',
        '立刻点击复制生成的 sk- 开头密钥，粘贴到下方第 2 步框里即可（注意余额需 ≥ 1 元）。',
      ],
      en: [
        'Click "Get Key ↗" to open DeepSeek Platform and sign in.',
        'Open "API keys", click "Create API key", and name it (e.g., T-Resume).',
        'Copy the sk-... key immediately and paste it into Step 2 below.',
      ],
    },
    hint: {
      zh: '性价比极高，中文简历润色与法学/财会表达自然',
      en: 'High value, strong Chinese & English resume rewriting',
    },
  },
  {
    id: 'qwen',
    label: '通义千问 Qwen',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    requiresKey: true,
    docsUrl: 'https://bailian.console.aliyun.com/',
    costTip: {
      zh: '阿里云百炼 · 新账号通常有免费体验额度',
      en: 'Alibaba Cloud DashScope — often includes starter free quota',
    },
    steps: {
      zh: [
        '点击右侧「前往官网获取 Key ↗」，用支付宝/阿里云账号登录百炼控制台；',
        '在右上角头像或左侧菜单找到「API-KEY 管理」，点击「创建我的 API-KEY」；',
        '复制生成的 sk- 开头密钥粘贴到下方第 2 步（确保账号已开通百炼模型服务）。',
      ],
      en: [
        'Click "Get Key ↗" and sign in to Alibaba Cloud Bailian Console.',
        'Open "API-KEY Management" and create a new API key.',
        'Copy the sk-... key and paste it into Step 2 below.',
      ],
    },
    hint: {
      zh: '阿里云百炼 OpenAI 兼容接口（如 qwen-plus / qwen-turbo）',
      en: 'Alibaba Cloud DashScope OpenAI-compatible endpoint',
    },
  },
  {
    id: 'kimi',
    label: 'Kimi (Moonshot)',
    baseUrl: 'https://api.moonshot.cn/v1',
    defaultModel: 'moonshot-v1-8k',
    requiresKey: true,
    docsUrl: 'https://platform.moonshot.cn/console/api-keys',
    costTip: {
      zh: '国内直连 · 新注册一般赠送体验代金券',
      en: 'Direct access in China — starter credit often included',
    },
    steps: {
      zh: [
        '点击右侧「前往官网获取 Key ↗」，手机号登录 Moonshot 开放平台；',
        '在「API Key 管理」点击「新建」，输入名称确认创建；',
        '复制完整 sk- 密钥粘贴到下方第 2 步，随后点测试连接即可。',
      ],
      en: [
        'Click "Get Key ↗" to open Moonshot Open Platform.',
        'Go to "API Key Management" and create a new key.',
        'Copy the sk-... key and paste it into Step 2 below.',
      ],
    },
    hint: {
      zh: 'Moonshot 官方兼容接口，中文语境细腻',
      en: 'Moonshot AI official OpenAI-compatible endpoint',
    },
  },
  {
    id: 'gemini',
    label: 'Gemini',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    defaultModel: 'gemini-2.5-flash',
    requiresKey: true,
    docsUrl: 'https://aistudio.google.com/apikey',
    costTip: {
      zh: 'Google AI Studio 提供免费层级额度（需当前网络可访问 Google）',
      en: 'Google AI Studio offers a generous free tier',
    },
    steps: {
      zh: [
        '点击右侧「前往官网获取 Key ↗」，使用 Google 账号登录 Google AI Studio；',
        '点击页面中的「Create API key」按钮生成密钥；',
        '复制 AIza 开头的密钥粘贴到下方第 2 步。',
      ],
      en: [
        'Click "Get Key ↗" and sign in to Google AI Studio.',
        'Click "Create API key" to generate a key.',
        'Copy the AIza... key and paste it into Step 2 below.',
      ],
    },
    hint: {
      zh: 'Google Gemini OpenAI 兼容接口（需网络可达 Google API）',
      en: 'Google Gemini OpenAI-compatible endpoint',
    },
  },
  {
    id: 'openai',
    label: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    requiresKey: true,
    docsUrl: 'https://platform.openai.com/api-keys',
    costTip: {
      zh: '英文简历润色极佳（需海外网络环境与余额）',
      en: 'Top-tier English resume phrasing (requires funded OpenAI account)',
    },
    steps: {
      zh: [
        '点击右侧「前往官网获取 Key ↗」登录 OpenAI Platform；',
        '进入「API keys」点击「Create new secret key」；',
        '复制 sk- 密钥粘贴到下方第 2 步（若直连不通可使用自定义中转地址）。',
      ],
      en: [
        'Click "Get Key ↗" to sign in to OpenAI Platform.',
        'Open "API keys" and click "Create new secret key".',
        'Copy the sk-... key and paste it into Step 2 below.',
      ],
    },
    hint: {
      zh: 'OpenAI 官方接口（英文简历润色极佳）',
      en: 'OpenAI official endpoint (great for English resumes)',
    },
  },
  {
    id: 'ollama',
    label: '本地 Ollama',
    baseUrl: 'http://localhost:11434/v1',
    defaultModel: 'qwen2.5:7b',
    requiresKey: false,
    docsUrl: 'https://ollama.com/',
    costTip: {
      zh: '完全免费 · 数据不出本机（需先在电脑安装并运行 Ollama）',
      en: '100% free & offline on your own computer via Ollama',
    },
    steps: {
      zh: [
        '在官网下载安装 Ollama，并在终端运行如 ollama run qwen2.5:7b；',
        '无需填写 API Key，确认下方展开的高级参数里模型名与你本地一致；',
        '若浏览器提示跨域 CORS，请设置环境变量 OLLAMA_ORIGINS=* 后重启 Ollama。',
      ],
      en: [
        'Install Ollama and pull a local model (e.g., ollama run qwen2.5:7b).',
        'Leave API Key empty and match the Model Name below to your pulled model.',
        'If CORS blocks browser requests, start Ollama with OLLAMA_ORIGINS=*.',
      ],
    },
    hint: {
      zh: '100% 本地大模型离线运行，无需 API Key（需本机先启动 Ollama）',
      en: '100% offline local LLM via Ollama (no API key required)',
    },
  },
  {
    id: 'custom',
    label: '自定义 / Custom',
    baseUrl: '',
    defaultModel: '',
    requiresKey: true,
    costTip: {
      zh: '适合有第三方聚合中转、校园接口或私有部署的同学',
      en: 'For any OpenAI-compatible proxy or self-hosted endpoint',
    },
    steps: {
      zh: [
        '向你的接口提供方获取 3 样信息：接口地址 (Base URL)、API Key、模型名称；',
        '在下方第 2 步粘贴 API Key，并在高级参数中填入 Base URL（通常以 /v1 结尾）与模型名；',
        '点击左下角「测试连通性」，看到绿色延迟提示后点保存即可。',
      ],
      en: [
        'Obtain Base URL, API Key, and Model Name from your provider.',
        'Paste your API Key in Step 2 and fill Base URL (usually ending in /v1) & Model.',
        'Click "Test Connection" until green, then save.',
      ],
    },
    hint: {
      zh: '填入任意兼容 OpenAI Chat Completions 协议的中转或私有接口',
      en: 'Any custom OpenAI-compatible Chat Completions endpoint',
    },
  },
];

export function createDefaultAiConfig(): AiConfig {
  return {
    providerPreset: 'deepseek',
    baseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    model: 'deepseek-chat',
  };
}

export function loadAiConfig(): AiConfig {
  try {
    const raw = localStorage.getItem(AI_CONFIG_STORAGE_KEY);
    if (!raw) return createDefaultAiConfig();
    const parsed = JSON.parse(raw) as Partial<AiConfig>;
    const validPreset = AI_PROVIDER_PRESETS.some((p) => p.id === parsed.providerPreset)
      ? (parsed.providerPreset as AiProviderPreset)
      : 'deepseek';
    return {
      providerPreset: validPreset,
      baseUrl: typeof parsed.baseUrl === 'string' ? parsed.baseUrl : '',
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
      model: typeof parsed.model === 'string' ? parsed.model : '',
    };
  } catch {
    return createDefaultAiConfig();
  }
}

export function saveAiConfig(config: AiConfig): void {
  try {
    localStorage.setItem(AI_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore quota error
  }
}

export function clearAiConfig(): AiConfig {
  try {
    localStorage.removeItem(AI_CONFIG_STORAGE_KEY);
  } catch {
    // Ignore storage error
  }
  return createDefaultAiConfig();
}

export function isAiConfigured(config: AiConfig): boolean {
  const preset = AI_PROVIDER_PRESETS.find((p) => p.id === config.providerPreset);
  const needsKey = preset ? preset.requiresKey : true;
  if (!config.baseUrl.trim() || !config.model.trim()) return false;
  if (needsKey && !config.apiKey.trim()) return false;
  return true;
}

export function normalizeCompletionsUrl(baseUrl: string): string {
  const trimmed = baseUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (trimmed.endsWith('/chat/completions')) return trimmed;
  return `${trimmed}/chat/completions`;
}

export async function testAiConnection(
  config: AiConfig,
  uiLang: UILang,
  externalSignal?: AbortSignal,
): Promise<{ ok: true; latencyMs: number } | { ok: false; error: string }> {
  const started = Date.now();
  try {
    await callChatCompletions({
      config,
      uiLang,
      messages: [
        { role: 'system', content: 'Reply with OK.' },
        { role: 'user', content: 'ping' },
      ],
      maxTokens: 16,
      temperature: 0,
      externalSignal,
    });
    return { ok: true, latencyMs: Date.now() - started };
  } catch (err) {
    return { ok: false, error: formatAiError(err, uiLang) };
  }
}

const TRACK_CONTEXT: Record<RoleTrack, string> = {
  tech: 'Software Engineering / Tech internship (emphasize tech stack, architecture, latency/reliability metrics)',
  product: 'Product Management internship (emphasize user pain points, PRD/wireframes, funnel/retention metrics)',
  operations: 'Operations & Marketing internship (emphasize content output, campaign growth, CTR/conversion numbers)',
  design: 'UI/UX Design internship (emphasize design systems, usability testing, dev handoff accuracy)',
  law: 'Law / Legal internship (emphasize due diligence, precedent research via PKULaw/Westlaw, contract drafting/review, Bar progress)',
  accounting: 'Accounting / Audit internship (emphasize audit workpapers, vouching, confirmations, Excel PivotTables/VLOOKUP, SAP/ERP, CPA progress)',
  finance: 'Finance / Equity Research internship (emphasize Wind/Choice/Bloomberg, DCF/comps modeling, sector coverage, CFA progress)',
  general: 'General / HR / Management internship (emphasize stakeholder coordination, workflow automation, measurable efficiency gains)',
};

export async function runAiResumeAction(params: {
  config: AiConfig;
  action: AiActionType;
  inputText: string;
  roleTrack: RoleTrack;
  resumeLang: ResumeLang;
  section: 'internship' | 'projects' | 'campus' | 'summary';
  uiLang: UILang;
  externalSignal?: AbortSignal;
}): Promise<AiActionResult> {
  const { config, action, inputText, roleTrack, resumeLang, section, uiLang, externalSignal } = params;
  const isSummary = section === 'summary';
  const targetLangName = resumeLang === 'zh' ? 'Simplified Chinese (简体中文)' : 'Professional English';
  const trackDesc = TRACK_CONTEXT[roleTrack];

  const systemPrompt = [
    'You are an expert career coach helping a candidate craft a concise, high-signal 1-page resume.',
    `Target track context: ${trackDesc}.`,
    `Target section: ${isSummary ? 'Resume Summary / Core Highlights (2–3 crisp sentences)' : 'Single resume bullet point (1 concise sentence/line)'}.`,
    'STRICT HONESTY RULE: Never fabricate fake numbers, companies, or achievements. If metrics are missing in a rewrite, insert clear placeholders like [X%] or [N人] / [N+] so the user fills in real figures.',
    'STYLE DISCIPLINE: Isolate individual ownership (never write "we/our team built"); avoid generic clichés ("hardworking, fast learner"). You may wrap only 1–2 key metrics or conclusions in **bold** (keep bold <=15% of total words).',
    'OUTPUT FORMAT RULE: Output ONLY the final rewritten text without leading bullet symbols (-, *, •) or surrounding quotation marks, UNLESS asked for a NOTE + RESULT format.',
  ].join('\n');

  let userPrompt = '';
  if (action === 'star_rewrite') {
    userPrompt = [
      `Rewrite the following rough student draft into a strong STAR-structured ${isSummary ? 'summary' : 'resume bullet'} in ${targetLangName}.`,
      isSummary
        ? 'Keep it to 2–3 tight, confident sentences highlighting major strengths and internship readiness.'
        : 'Start with a strong domain-appropriate action verb, explain the concrete method/tool, and highlight measurable outcome (or use [X%] placeholder if no number is given).',
      '',
      `Draft:\n${inputText}`,
    ].join('\n');
  } else if (action === 'condense') {
    userPrompt = [
      `Condense the following ${isSummary ? 'summary' : 'resume bullet'} in ${targetLangName} so it fits cleanly on a single A4 page without losing key facts, tools, or numbers.`,
      isSummary
        ? 'Shorten by ~30–40% into 1–2 crisp sentences.'
        : 'Make it fit comfortably in 1 line (~22–38 Chinese chars or ~14–22 English words) while preserving all metrics.',
      '',
      `Text:\n${inputText}`,
    ].join('\n');
  } else if (action === 'translate') {
    const hasCjk = /[\u4e00-\u9fff]/.test(inputText);
    userPrompt = hasCjk
      ? [
          'Translate the following Chinese resume text into idiomatic, ATS-friendly English resume phrasing.',
          isSummary
            ? 'Use crisp resume summary tone without first-person pronouns ("I", "My").'
            : 'Omit first-person pronouns ("I", "My") and begin with a strong past-tense action verb.',
          '',
          `Text:\n${inputText}`,
        ].join('\n')
      : [
          'Translate the following English resume text into concise, professional Simplified Chinese resume phrasing.',
          'Use natural Chinese HR-preferred terminology matching the target track.',
          '',
          `Text:\n${inputText}`,
        ].join('\n');
  } else {
    // polish_weak
    const noteLang = uiLang === 'zh' ? 'Simplified Chinese' : 'English';
    userPrompt = [
      `Inspect the text below for passive/weak verbs (such as 参与, 负责, 帮忙, 了解, helped, worked on, responsible for) or vague phrasing, and upgrade it in ${targetLangName}.`,
      `Return exactly two labeled lines:`,
      `NOTE: <1 short sentence in ${noteLang} explaining what weak phrasing was upgraded>`,
      `RESULT: <the upgraded resume text alone, with no bullet symbol or quotes>`,
      '',
      `Text:\n${inputText}`,
    ].join('\n');
  }

  const raw = await callChatCompletions({
    config,
    uiLang,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
    maxTokens: 320,
    temperature: 0.4,
    externalSignal,
  });

  if (action === 'polish_weak') {
    const noteMatch = raw.match(/NOTE:\s*(.+)/i);
    const resultMatch = raw.match(/RESULT:\s*([\s\S]+)/i);
    if (resultMatch) {
      return {
        suggestion: cleanBulletOutput(resultMatch[1]),
        note: noteMatch ? noteMatch[1].trim() : undefined,
      };
    }
  }

  return {
    suggestion: cleanBulletOutput(raw),
  };
}

function cleanBulletOutput(text: string): string {
  return text
    .trim()
    .replace(/^[-*•·]\s+/, '')
    .replace(/^["“「](.+)["”」]$/s, '$1')
    .trim();
}

async function callChatCompletions(params: {
  config: AiConfig;
  uiLang: UILang;
  messages: Array<{ role: 'system' | 'user'; content: string }>;
  maxTokens: number;
  temperature: number;
  externalSignal?: AbortSignal;
}): Promise<string> {
  const { config, uiLang, messages, maxTokens, temperature, externalSignal } = params;
  const endpoint = normalizeCompletionsUrl(config.baseUrl);
  if (!endpoint) {
    throw new Error(uiLang === 'zh' ? '请先填写有效的 API Base URL' : 'Please provide a valid API Base URL');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (config.apiKey.trim()) {
      headers.Authorization = `Bearer ${config.apiKey.trim()}`;
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model: config.model.trim(),
        messages,
        max_tokens: maxTokens,
        temperature,
      }),
    });

    if (!res.ok) {
      let detail = '';
      try {
        const errJson = (await res.json()) as { error?: { message?: string } };
        detail = errJson?.error?.message || '';
      } catch {
        // Ignore parse error
      }
      throw new HttpStatusError(res.status, detail);
    }

    const data = (await res.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data?.choices?.[0]?.message?.content;
    if (!content || !content.trim()) {
      throw new Error(uiLang === 'zh' ? '模型返回了空内容，请重试或更换模型名' : 'Model returned empty content.');
    }
    return content.trim();
  } finally {
    clearTimeout(timeoutId);
    if (externalSignal) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

class HttpStatusError extends Error {
  status: number;
  detail: string;
  constructor(status: number, detail: string) {
    super(`HTTP ${status}: ${detail}`);
    this.status = status;
    this.detail = detail;
  }
}

export function formatAiError(err: unknown, uiLang: UILang): string {
  const isZh = uiLang === 'zh';
  if (err instanceof DOMException && err.name === 'AbortError') {
    return isZh ? '请求已取消或超时（30 秒），请检查网络后重试' : 'Request cancelled or timed out (30s).';
  }
  if (err instanceof HttpStatusError) {
    if (err.status === 401 || err.status === 403) {
      return isZh
        ? `鉴权失败 (HTTP ${err.status})：请检查 API Key 是否正确或已过期`
        : `Authentication failed (HTTP ${err.status}): verify your API Key.`;
    }
    if (err.status === 404) {
      return isZh
        ? '接口地址或模型名不存在 (HTTP 404)：请检查 Base URL（通常需带 /v1）与模型名称'
        : 'Endpoint or model not found (HTTP 404): verify Base URL and model name.';
    }
    if (err.status === 429) {
      return isZh
        ? '触发限流或额度不足 (HTTP 429)：请检查账户余额或稍后再试'
        : 'Rate limit or quota exceeded (HTTP 429): check your account balance.';
    }
    return isZh
      ? `接口返回错误 (HTTP ${err.status})${err.detail ? `：${err.detail}` : ''}`
      : `API error (HTTP ${err.status})${err.detail ? `: ${err.detail}` : ''}`;
  }
  if (err instanceof TypeError) {
    return isZh
      ? '网络请求失败（可能是跨域 CORS 限制、接口地址无法访问或本地 Ollama 未开启跨域）'
      : 'Network error (possible CORS restriction, unreachable endpoint, or network offline).';
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return isZh ? '请求失败，请检查 AI 接口配置' : 'Request failed. Check AI settings.';
}
