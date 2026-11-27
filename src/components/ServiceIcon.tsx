import {
  Accessibility,
  Activity,
  CalendarDays,
  Clock3,
  FileSearch,
  HandHeart,
  HeartPulse,
  ListChecks,
  Map,
  ShieldCheck,
  Users,
  Wheat,
} from 'lucide-react'

import type { ServiceIconName } from '@/data/services'

const iconMap = {
  calendar: CalendarDays,
  clock: Clock3,
  shield: ShieldCheck,
  wheat: Wheat,
  accessibility: Accessibility,
  activity: Activity,
  heartPulse: HeartPulse,
  handHeart: HandHeart,
  users: Users,
  fileSearch: FileSearch,
  map: Map,
  listChecks: ListChecks,
}

type ServiceIconProps = {
  name: ServiceIconName
  className?: string
}

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = iconMap[name]
  return <Icon className={className} aria-hidden="true" />
}
