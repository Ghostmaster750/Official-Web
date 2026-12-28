// One line of the visitor's list, as it appears in the email or WhatsApp message
export const line = (i) => `${i.name}${i.detail ? `, ${i.detail}` : ""}${i.qty ? `: ${i.qty}` : ""}`;
export const LONG = 1900; // some email apps cut off links longer than this. WhatsApp takes about twice as much.
