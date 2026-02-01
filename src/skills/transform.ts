import { AnthropicClient } from "../client";
import { Skill, SkillInput, SkillOutput } from "../types";

const SYSTEM_PROMPT =
  "You are a text transformation assistant. Transform the provided text according to the specified instructions. Output only the transformed text.";

export function createTransformSkill(client: AnthropicClient): Skill {
  return {
    name: "transform",
    description:
      "Transform text according to instructions (e.g., rewrite, translate, reformat)",
    async execute(input: SkillInput): Promise<SkillOutput> {
      if (!input.context) {
        throw new Error(
          "Transform skill requires context with transformation instructions"
        );
      }
      const userMessage = `Transformation instructions: ${input.context}\n\nText to transform:\n${input.prompt}`;
      return client.complete(SYSTEM_PROMPT, userMessage, {
        maxTokens: input.maxTokens,
        temperature: input.temperature ?? 0.5,
      });
    },
  };
}
