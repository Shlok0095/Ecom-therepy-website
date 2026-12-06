import type { ImageId } from '@/lib/images'

/**
 * Industries we build software for, with the kinds of solutions typically built in each.
 *
 * This describes capability, not client history: nothing here claims past clients or results. If the company wants
 * to add named case studies, they belong on the Work page once they can be verified.
 */
export interface Industry {
  id: string
  name: string
  summary: string
  /** Typical solutions for this industry. */
  solutions: string[]
  image: ImageId
}

export const INDUSTRIES: Industry[] = [
  {
    id: 'ecommerce',
    name: 'E-commerce & Retail',
    summary: 'Storefronts, catalogues and order flow that keep up with demand.',
    solutions: ['Online stores and catalogues', 'Order and inventory tools', 'Payment and delivery integrations'],
    image: 'industry-ecommerce' as ImageId,
  },
  {
    id: 'fintech',
    name: 'Fintech & Banking',
    summary: 'Secure, auditable software for money movement and customer accounts.',
    solutions: ['Payment and wallet flows', 'KYC and onboarding journeys', 'Reporting and audit trails'],
    image: 'industry-fintech' as ImageId,
  },
  {
    id: 'healthcare',
    name: 'Healthcare',
    summary: 'Dependable tools for clinics, records and patient communication.',
    solutions: ['Appointment and patient portals', 'Records and reports', 'Secure messaging and reminders'],
    image: 'industry-healthcare' as ImageId,
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    summary: 'Clear visibility across stock, fleets and deliveries.',
    solutions: ['Shipment and order tracking', 'Warehouse and inventory systems', 'Dispatch and route tools'],
    image: 'industry-logistics' as ImageId,
  },
  {
    id: 'education',
    name: 'Education & EdTech',
    summary: 'Learning platforms that people actually finish.',
    solutions: ['Course and learning platforms', 'Admissions and student portals', 'Assessment and progress tracking'],
    image: 'industry-education' as ImageId,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    summary: 'Digitising the shop floor and the back office.',
    solutions: ['Production and quality tracking', 'Inventory and procurement', 'Dashboards for plant managers'],
    image: 'industry-manufacturing' as ImageId,
  },
]
