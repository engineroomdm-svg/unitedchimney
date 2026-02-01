import { AnthropicSkillRegistry } from "./registry";
import { Skill, SkillInput, SkillOutput } from "./types";

function createMockSkill(name: string): Skill {
  return {
    name,
    description: `Mock skill: ${name}`,
    async execute(input: SkillInput): Promise<SkillOutput> {
      return {
        result: `mock result for ${input.prompt}`,
        model: "mock-model",
        usage: { inputTokens: 10, outputTokens: 20 },
      };
    },
  };
}

describe("AnthropicSkillRegistry", () => {
  let registry: AnthropicSkillRegistry;

  beforeEach(() => {
    registry = new AnthropicSkillRegistry();
  });

  test("registers and retrieves a skill", () => {
    const skill = createMockSkill("test-skill");
    registry.register(skill);
    expect(registry.get("test-skill")).toBe(skill);
  });

  test("returns undefined for unregistered skill", () => {
    expect(registry.get("nonexistent")).toBeUndefined();
  });

  test("throws when registering duplicate skill name", () => {
    registry.register(createMockSkill("duplicate"));
    expect(() => registry.register(createMockSkill("duplicate"))).toThrow(
      "Skill already registered: duplicate"
    );
  });

  test("lists all registered skills", () => {
    registry.register(createMockSkill("skill-a"));
    registry.register(createMockSkill("skill-b"));
    const skills = registry.list();
    expect(skills).toHaveLength(2);
    expect(skills.map((s) => s.name)).toEqual(["skill-a", "skill-b"]);
  });

  test("executes a registered skill", async () => {
    registry.register(createMockSkill("runner"));
    const output = await registry.execute("runner", { prompt: "hello" });
    expect(output.result).toBe("mock result for hello");
  });

  test("throws when executing unknown skill", async () => {
    await expect(
      registry.execute("unknown", { prompt: "hello" })
    ).rejects.toThrow("Unknown skill: unknown");
  });
});
