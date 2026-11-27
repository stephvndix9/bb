import {
  Activity,
  Blocks,
  CalendarDays,
  ChartPie,
  ClipboardCheck,
  CreditCard,
  FileText,
  GraduationCap,
  KeyRound,
  LayoutDashboard,
  Receipt,
  Settings,
  Tag,
  UserCog,
  UserPlus,
  Users,
  UsersRound,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import type messages from "@/messages/en"

import type { Template } from "./templates"

/** A key in messages/<locale>.json → nav; useNavGroups() gives the translated menu. */
export type NavKey = keyof (typeof messages)["nav"]

export type NavItem = {
  title: NavKey
  href: string
  icon: LucideIcon
  /** Available in Dashral Pro only — links to the upgrade page. */
  pro?: boolean
  /** Renders a collapsible sub-menu. `href` is the section prefix used for the active state. */
  children?: { title: NavKey; href: string }[]
}

export type NavGroup = {
  label: NavKey
  items: NavItem[]
}

// @dashral-if classic
/** Classic's menu adapted for Béjaïa Logistique. */
export const navGroups: NavGroup[] = [
  {
    label: "administration",
    items: [
      { title: "overview", href: "/", icon: LayoutDashboard },
      { title: "collaborators", href: "/projects", icon: Users },
      { title: "training", href: "/finance", icon: GraduationCap },
      { title: "onboarding", href: "/getting-started", icon: ClipboardCheck },
      { title: "documents", href: "/files", icon: FileText },
      { title: "maintenance", href: "/inventory", icon: Wrench },
      { title: "calendar", href: "/monitoring", icon: CalendarDays },
    ],
  },
  {
    label: "collaborator",
    items: [{ title: "collaboratorSpace", href: "/support", icon: UserPlus }],
  },
  {
    label: "pages",
    items: [{ title: "settings", href: "/settings", icon: Settings }],
  },
]

// @dashral-end

// @dashral-if inset
/**
 * Inset's menu: its own pages, then the ones it shares with Classic. Everything that would take you out of Inset's
 * frame stays in Classic's menu only: the Pro features (their pages show them in Classic), sign-in, sign-up and the
 * error pages.
 */
export const insetNavGroups: NavGroup[] = [
  {
    label: "workspace",
    items: [
      { title: "overview", href: "/inset", icon: LayoutDashboard },
      { title: "customers", href: "/inset/customers", icon: UsersRound },
      { title: "invoices", href: "/inset/invoices", icon: Receipt },
      { title: "activity", href: "/inset/activity", icon: Activity },
    ],
  },
  {
    label: "insights",
    items: [{ title: "reports", href: "/inset/reports", icon: ChartPie }],
  },
  {
    label: "organization",
    items: [
      { title: "team", href: "/inset/team", icon: UserCog },
      { title: "billing", href: "/inset/billing", icon: CreditCard },
    ],
  },
  {
    label: "developers",
    items: [
      { title: "apiKeys", href: "/inset/api-keys", icon: KeyRound },
      { title: "integrations", href: "/inset/integrations", icon: Blocks },
    ],
  },
  {
    label: "pages",
    items: [
      { title: "settings", href: "/inset/settings", icon: Settings },
      { title: "pricing", href: "/inset/pricing", icon: Tag },
    ],
  },
]

// @dashral-end

export const templateNavGroups: Record<Template, NavGroup[]> = {
  // @dashral-if classic
  classic: navGroups,
  // @dashral-end
  // @dashral-if inset
  inset: insetNavGroups,
  // @dashral-end
}
