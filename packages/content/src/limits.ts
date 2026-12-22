// Plain constants with no zod import, so client components can use them
// without pulling the validation library into the browser bundle.
export const CONTACT_LIMITS = { name: 100, message: 2000, messageMin: 10 } as const;
export const CHAT_LIMITS = { maxMessages: 12, maxChars: 600 } as const;
