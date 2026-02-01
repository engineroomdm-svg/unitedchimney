import { AnthropicClient } from "../client";
import { Skill, SkillInput, SkillOutput } from "../types";

const SYSTEM_PROMPT =
  "You are an analytical assistant. Analyze the provided content and provide structured insights, identifying key themes, patterns, and noteworthy observations. Be thorough but concise.";

export function createAnalyzeSkill(client: AnthropicClient): Skill {
  return {
    name: "analyze",
    description: "Analyze text and provide structured insights",
    async execute(input: SkillInput): Promise<SkillOutput> {
      const userMessage = input.context
        ? `Analysis focus: ${input.context}\n\nContent to analyze:\n${input.prompt}`
        : `Analyze the following content:\n${input.prompt}`;
      return client.complete(SYSTEM_PROMPT, userMessage, {
        maxTokens: input.maxTokens,
        temperature: input.temperature ?? 0.4,
      });
    },
  };
}
