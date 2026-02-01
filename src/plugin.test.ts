import { createAnthropicSkillsPlugin } from "./plugin";

jest.mock("@anthropic-ai/sdk", () => {
  return jest.fn().mockImplementation(() => ({
    messages: {
      create: jest.fn().mockResolvedValue({
        content: [{ type: "text", text: "mocked response" }],
        model: "claude-sonnet-4-20250514",
        usage: { input_tokens: 50, output_tokens: 100 },
      }),
    },
  }));
});

describe("createAnthropicSkillsPlugin", () => {
  test("creates plugin with all built-in skills", () => {
    const plugin = createAnthropicSkillsPlugin({ apiKey: "test-key" });
    const skills = plugin.list();
    const skillNames = skills.map((s) => s.name);

    expect(skillNames).toContain("summarize");
    expect(skillNames).toContain("generate");
    expect(skillNames).toContain("analyze");
    expect(skillNames).toContain("transform");
    expect(skills).toHaveLength(4);
  });

  test("can retrieve individual skills by name", () => {
    const plugin = createAnthropicSkillsPlugin({ apiKey: "test-key" });

    expect(plugin.get("summarize")).toBeDefined();
    expect(plugin.get("generate")).toBeDefined();
    expect(plugin.get("analyze")).toBeDefined();
    expect(plugin.get("transform")).toBeDefined();
    expect(plugin.get("nonexistent")).toBeUndefined();
  });

  test("executes a skill through the registry", async () => {
    const plugin = createAnthropicSkillsPlugin({ apiKey: "test-key" });
    const output = await plugin.execute("summarize", {
      prompt: "Some text to summarize",
    });

    expect(output.result).toBe("mocked response");
    expect(output.model).toBe("claude-sonnet-4-20250514");
    expect(output.usage.inputTokens).toBe(50);
    expect(output.usage.outputTokens).toBe(100);
  });

  test("throws for unknown skill execution", async () => {
    const plugin = createAnthropicSkillsPlugin({ apiKey: "test-key" });

    await expect(
      plugin.execute("plugin", { prompt: "test" })
    ).rejects.toThrow("Unknown skill: plugin");
  });
});
