import { FORK_DEFAULT_MODEL_ID, FORK_DEFAULT_PROVIDER_ID } from "@cline/shared";
import { describe, expect, it } from "vitest";
import { getModelsForProvider, getProvider } from "./model-registry";

describe("fork default provider", () => {
	it("points a new install at xAI grok-4.7", async () => {
		expect(FORK_DEFAULT_PROVIDER_ID).toBe("xai");
		expect(FORK_DEFAULT_MODEL_ID).toBe("grok-4.7");

		const provider = await getProvider(FORK_DEFAULT_PROVIDER_ID);
		expect(provider).toMatchObject({
			id: "xai",
			defaultModelId: "grok-4.7",
			baseUrl: "https://api.x.ai/v1",
			env: ["XAI_API_KEY"],
		});

		const model = (await getModelsForProvider("xai"))["grok-4.7"];
		expect(model).toMatchObject({
			id: "grok-4.7",
			name: "Grok 4.7",
		});
		expect(model?.capabilities).toEqual(expect.arrayContaining(["tools"]));
	});

	it("keeps the Cline provider available beside the fork default", async () => {
		const cline = await getProvider("cline");
		expect(cline?.id).toBe("cline");
		expect(cline?.id).not.toBe(FORK_DEFAULT_PROVIDER_ID);
	});
});
