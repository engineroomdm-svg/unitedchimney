export interface SkillInput {
  prompt: string;
  context?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface SkillOutput {
  result: string;
  model: string;
  usage: {
    inputTokens: number;
    outputTokens: number;
  };
}

export interface Skill {
  name: string;
  description: string;
  execute(input: SkillInput): Promise<SkillOutput>;
}

export interface PluginConfig {
  apiKey: string;
  model?: string;
  defaultMaxTokens?: number;
  defaultTemperature?: number;
}

export interface SkillRegistry {
  register(skill: Skill): void;
  get(name: string): Skill | undefined;
  list(): Skill[];
  execute(name: string, input: SkillInput): Promise<SkillOutput>;
}
