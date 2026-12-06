/**
 * Business contact details: the single source for every phone, WhatsApp and call link on the site.
 *
 * The numbers are the ones already published in the company's own pricing guide
 * (public/ecom-therapy-pricing-guide.html) and used by the footer / contact form. To change a number,
 * change it here and nowhere else.
 */

export const CONTACT = {
  /** WhatsApp Business: digits only, country code first, no "+" (the format wa.me expects). */
  whatsappNumber: '919122872786',
  /** Human-readable form of the WhatsApp number. */
  whatsappDisplay: '+91 91228 72786',
  /** Numbers shown for calls. The first one is the one behind the floating call button. */
  phones: [
    { label: 'Primary', tel: '+919122872786', display: '+91 91228 72786' },
    { label: 'Alternate', tel: '+919934945261', display: '+91 99349 45261' },
  ],
} as const

export const PRIMARY_PHONE = CONTACT.phones[0]

/** `https://wa.me/<number>`, with the message pre-filled when one is given. */
export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const telHref = (tel: string = PRIMARY_PHONE.tel) => `tel:${tel}`

/** Pre-filled WhatsApp message for a general enquiry. */
export const GENERAL_WHATSAPP_MESSAGE = 'Hi, I would like to know more about your software services. Could you help me with the next steps?'

/** Pre-filled WhatsApp message for one service, used by the service pages and the floating button. */
export function serviceWhatsAppMessage(serviceTitle: string): string {
  return `Hi, I'm interested in your ${serviceTitle} service. Could you share the available packages and pricing?`
}

/** Pre-filled WhatsApp message for one solution group (marketing, data, messaging, industry software, staffing). These are quoted, so it asks how they work. */
export function solutionWhatsAppMessage(title: string): string {
  return `Hi, I'm interested in your ${title} offering. Could you tell me how it works and what you would need from me to give a quotation?`
}
