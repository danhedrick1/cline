import { describe, expect, it } from "vitest";
import { resolveScheduleModelSelection } from "./model-selection";

const emptySettings = {
	getLastUsedProviderSettings: () => undefined,
	getProviderSettings: () => undefined,
};

describe("resolveScheduleModelSelection", () => {
	it("defaults a new schedule to xAI grok-4.7", () => {
		expect(resolveScheduleModelSelection({}, emptySettings)).toEqual({
			provider: "xai",
			model: "grok-4.7",
		});
	});

	it("keeps an explicit provider and model", () => {
		expect(
			resolveScheduleModelSelection(
				{ provider: "anthropic", model: "claude-sonnet-4-6" },
				emptySettings,
			),
		).toEqual({
			provider: "anthropic",
			model: "claude-sonnet-4-6",
		});
	});

	it("does not invent a Grok model for a different provider", () => {
		expect(() =>
			resolveScheduleModelSelection({ provider: "anthropic" }, emptySettings),
		).toThrow(/anthropic/);
	});
});
