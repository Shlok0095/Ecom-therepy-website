import type { ImageId } from '@/lib/images'

/**
 * The six stages of a project, in plain language: Strategy → Design → Development → Testing → Deployment → Support.
 * They are the overview of the five detailed steps on the Process page, which keep their own deliverables.
 */
export interface DeliveryStage {
  id: string
  title: string
  text: string
  image: ImageId
}

export const DELIVERY_STAGES: DeliveryStage[] = [
  {
    id: 'strategy',
    title: 'Strategy',
    text: 'We turn your goals into a clear scope, a plan and an estimate.',
    image: 'stage-strategy' as ImageId,
  },
  {
    id: 'design',
    title: 'Design',
    text: 'Wireframes and designs you can click through before anything is built.',
    image: 'stage-design' as ImageId,
  },
  {
    id: 'development',
    title: 'Development',
    text: 'Built in two-week sprints, each closed with a working demo.',
    image: 'stage-development' as ImageId,
  },
  {
    id: 'testing',
    title: 'Testing',
    text: 'Automated and manual checks for quality, speed and security.',
    image: 'stage-testing' as ImageId,
  },
  {
    id: 'deployment',
    title: 'Deployment',
    text: 'A controlled release to production, watched from the first minute.',
    image: 'stage-deployment' as ImageId,
  },
  {
    id: 'support',
    title: 'Support',
    text: 'Ongoing monitoring, updates and fixes, on a plan that suits you.',
    image: 'stage-support' as ImageId,
  },
]
