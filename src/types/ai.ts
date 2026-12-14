export type AiProviderPreset =
  | 'deepseek'
  | 'qwen'
  | 'kimi'
  | 'gemini'
  | 'openai'
  | 'ollama'
  | 'custom';

export interface AiConfig {
  providerPreset: AiProviderPreset;
  baseUrl: string;
  apiKey: string;
  model: string;
}

export type AiActionType = 'star_rewrite' | 'condense' | 'translate' | 'polish_weak';

export interface AiActionResult {
  suggestion: string;
  note?: string;
}
