/** The only CTA label on the site (DESIGN.md: WhatsApp button). */
export const CTA_LABEL = 'Order / Ask price on WhatsApp';

const GREETING = 'Hi Mi Cakes,';

/** Build a wa.me link. `number` is international format, digits only. */
export function whatsappLink(number: string, message: string): string {
  if (!/^\d+$/.test(number)) {
    throw new Error(`WhatsApp number must be digits only, got "${number}"`);
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function cakeMessage(cakeName: string): string {
  return `${GREETING} I'd like to order / ask the price of: ${cakeName}`;
}

/** `label` is the category's singular WhatsApp label from PRD, e.g. "birthday cake". */
export function categoryMessage(label: string): string {
  return `${GREETING} I'd like to order / ask the price of a ${label}`;
}

export function generalMessage(): string {
  return `${GREETING} I'd like to order a cake.`;
}
