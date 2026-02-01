import { AnthropicClient } from "../client";
import { Skill, SkillInput, SkillOutput } from "../types";

const SYSTEM_PROMPT =
  "You are a creative writing assistant. Generate text based on the user's prompt. Follow any style or format instructions provided.";

export function createGenerateSkill(client: AnthropicClient): Skill {
  return {
    name: "generate",
    description: "Generate text based on a prompt",
    async execute(input: SkillInput): Promise<SkillOutput> {
      const userMessage = input.context
        ? `Style/context: ${input.context}\n\nPrompt: ${input.prompt}`
        : input.prompt;
      return client.complete(SYSTEM_PROMPT, userMessage, {
        maxTokens: input.maxTokens,
        temperature: input.temperature ?? 0.8,
      });
    },
  };
}
