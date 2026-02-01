import { AnthropicClient } from "../client";
import { Skill, SkillInput, SkillOutput } from "../types";

const SYSTEM_PROMPT =
  "You are a precise summarization assistant. Provide clear, concise summaries that capture the key points of the given text. Respond only with the summary.";

export function createSummarizeSkill(client: AnthropicClient): Skill {
  return {
    name: "summarize",
    description: "Summarize text into a concise overview",
    async execute(input: SkillInput): Promise<SkillOutput> {
      const userMessage = input.context
        ? `Context: ${input.context}\n\nText to summarize:\n${input.prompt}`
        : `Summarize the following text:\n${input.prompt}`;
      return client.complete(SYSTEM_PROMPT, userMessage, {
        maxTokens: input.maxTokens,
        temperature: input.temperature ?? 0.3,
      });
    },
  };
}
