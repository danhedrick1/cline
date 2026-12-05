/**
 * Fallback default model for the Cline provider. The `cline` provider manifest
 * in `@cline/llms` prefers the first entry of the Cline recommended-models list
 * and falls back to this id when that list is empty.
 */
export const CLINE_DEFAULT_MODEL_ID = "anthropic/claude-sonnet-5.5";

/**
 * The same default model expressed in Anthropic's first-party id format.
 *
 * Gateways (Cline, OpenRouter) address Anthropic models with a namespaced,
 * dotted id (`anthropic/claude-sonnet-5.5`); Anthropic's own API uses a bare,
 * dash-separated id (`claude-sonnet-5-5`). Derive it from
 * {@link CLINE_DEFAULT_MODEL_ID} so the two can never drift apart.
 */
export const ANTHROPIC_DEFAULT_MODEL_ID = CLINE_DEFAULT_MODEL_ID.replace(
	/^anthropic\//,
	"",
).replaceAll(".", "-");

/**
 * Provider a new install uses when the user has not chosen one.
 *
 * Upstream Cline starts on its own provider. This fork starts on xAI so a
 * fresh CLI or editor profile is already pointed at Grok. Selecting another
 * provider still works; this value is only the fallback.
 */
export const FORK_DEFAULT_PROVIDER_ID = "xai";

/**
 * Model id used with {@link FORK_DEFAULT_PROVIDER_ID}.
 *
 * `grok-4.7` is xAI's current model for coding and agent work (500k context,
 * tool use, reasoning). It is also the id in the bundled xAI catalog. The xAI
 * provider manifest uses this same constant so the catalog default and the
 * product default cannot drift.
 */
export const FORK_DEFAULT_MODEL_ID = "grok-4.7";
