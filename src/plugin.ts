import { AnthropicClient } from "./client";
import { AnthropicSkillRegistry } from "./registry";
import {
  createAnalyzeSkill,
  createGenerateSkill,
  createSummarizeSkill,
  createTransformSkill,
} from "./skills";
import { PluginConfig, SkillRegistry } from "./types";

export function createAnthropicSkillsPlugin(
  config: PluginConfig
): SkillRegistry {
  const client = new AnthropicClient(config);
  const registry = new AnthropicSkillRegistry();

  registry.register(createSummarizeSkill(client));
  registry.register(createGenerateSkill(client));
  registry.register(createAnalyzeSkill(client));
  registry.register(createTransformSkill(client));

  return registry;
}
