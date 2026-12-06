import type { ComponentType } from 'react'

import AiScreen from './AiScreen'
import DesignScreen from './DesignScreen'
import DevOpsScreen from './DevOpsScreen'
import EnterpriseScreen from './EnterpriseScreen'
import MobileScreen from './MobileScreen'
import QaScreen from './QaScreen'
import SaasScreen from './SaasScreen'
import SupportScreen from './SupportScreen'
import { Canvas } from './kit'
import WebDevScreen from './WebDevScreen'

/**
 * One mock interface per service, keyed by the service slug from lib/content (the single source of truth for
 * the services themselves). Each is a distinct, purpose-built React UI, not a reused template or stock image.
 */
export const SCREENS: Record<string, ComponentType> = {
  'web-development': WebDevScreen,
  'web-applications': SaasScreen,
  'software-development': EnterpriseScreen,
  'devops-cloud': DevOpsScreen,
  'ai-ml-solutions': AiScreen,
  'mobile-apps': MobileScreen,
  'ui-ux-design': DesignScreen,
  'qa-security': QaScreen,
  maintenance: SupportScreen,
}

/** Only reached if a service is added to lib/content without a matching screen. */
function GenericScreen() {
  return <Canvas className="bg-[linear-gradient(135deg,#1c2040,#101522)]">{null}</Canvas>
}

export const screenFor = (slug: string): ComponentType => SCREENS[slug] ?? GenericScreen
