// Centrale WhatsApp-contactgegevens. Eén plek aanpassen (bijv. ander nummer
// of andere voorinvultekst) werkt dan overal door — floating knop én hero-CTA.
export const WHATSAPP_NUMMER = "31653105861";

export function whatsappLink(bericht: string) {
  return `https://wa.me/${WHATSAPP_NUMMER}?text=${encodeURIComponent(bericht)}`;
}
