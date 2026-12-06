'use client'

import { Phone } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { FaWhatsapp } from 'react-icons/fa'

import { GENERAL_WHATSAPP_MESSAGE, PRIMARY_PHONE, serviceWhatsAppMessage, telHref, whatsappHref } from '@/lib/contact'
import { getServiceBySlug } from '@/lib/content'

/** The service a path belongs to (/services/<slug>), if any. */
function serviceForPath(pathname: string) {
  const match = /^\/services\/([^/]+)\/?$/.exec(pathname)
  return match ? getServiceBySlug(match[1]) : undefined
}

const button =
  'group/fc relative grid h-12 w-12 place-items-center rounded-full ring-1 ring-black/10 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:scale-[1.07] focus-visible:-translate-y-0.5 focus-visible:scale-[1.07] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-black active:scale-95 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:h-[52px] sm:w-[52px]'

const tip =
  'pointer-events-none absolute right-full top-1/2 mr-3 hidden -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg border border-line-strong bg-charcoal px-3 py-1.5 text-xs font-medium text-fg opacity-0 shadow-lift transition-[opacity,transform] duration-200 group-hover/fc:translate-x-0 group-hover/fc:opacity-100 group-focus-visible/fc:translate-x-0 group-focus-visible/fc:opacity-100 md:block motion-reduce:transition-none'

/**
 * Two fixed, always-available contact controls: WhatsApp (with a message that matches the page: on a service page
 * it names that service) and a call button. Same size, shape and motion; the call one is the black primary look and the
 * WhatsApp one a white surface with a black icon (the theme is monochrome, so no brand green). Numbers come from lib/contact.ts.
 */
export default function FloatingContact() {
  const pathname = usePathname() ?? '/'
  const service = serviceForPath(pathname)

  const message = service ? serviceWhatsAppMessage(service.title) : GENERAL_WHATSAPP_MESSAGE
  const whatsappLabel = service ? `Ask about ${service.title} on WhatsApp` : 'Chat with us on WhatsApp'
  const callLabel = `Call us on ${PRIMARY_PHONE.display}`

  return (
    <div
      data-floating-contact
      className="floating-contact fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] sm:bottom-6 sm:right-6"
    >
      <a
        href={telHref()}
        aria-label={callLabel}
        data-fc="call"
        className={`${button} bg-gradient-to-b from-violet-hover to-violet text-on-primary shadow-[0_12px_24px_-10px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.14)]`}
      >
        <Phone className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden />
        <span aria-hidden className={tip}>
          Call {PRIMARY_PHONE.display}
        </span>
      </a>
      <a
        href={whatsappHref(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsappLabel}
        data-fc="whatsapp"
        className={`${button} bg-gradient-to-b from-white to-[#f5f5f5] text-black shadow-[0_12px_24px_-12px_rgba(0,0,0,0.3),inset_0_1px_0_#fff]`}
      >
        <FaWhatsapp className="h-[26px] w-[26px]" aria-hidden />
        <span aria-hidden className={tip}>
          {service ? `Ask about ${service.title}` : 'Chat on WhatsApp'}
        </span>
      </a>
    </div>
  )
}
