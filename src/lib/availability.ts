/**
 * Availability tag, driven by the AVAILABLE_TO_JOIN environment variable.
 * Read at build time: change it (locally in .env.local, or in Vercel's
 * project settings) and redeploy. It's opt-in, so an unset or "false"
 * value hides the tag and the site never claims availability by mistake.
 */
export const isAvailable = process.env.AVAILABLE_TO_JOIN?.trim().toLowerCase() === "true";

export const availabilityLabel = "Available to join immediately";

/** The line under every "Let's work together" block. */
export const contactLine = isAvailable
  ? "I’m available to join immediately. Email is the best way to reach me."
  : "Email is the best way to reach me.";
