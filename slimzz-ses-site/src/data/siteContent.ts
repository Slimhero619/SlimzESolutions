export const companyName = 'SLIMZZ Enterprise Solutions'
export const tagline = 'Precision over noise. Simplicity over chaos.'
export const email = 'slimzztv@outlook.com'

export const navItems = [
  { label: 'Services', href: '/#services' },
  { label: 'Demos', href: '/demos/' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '#contact' },
]

export const capabilities = [
  { label: 'SharePoint & SPFx', icon: 'folder' },
  { label: 'Power Platform & Automation', icon: 'automation' },
  { label: 'Microsoft 365 Consulting', icon: 'grid' },
  { label: 'Custom Business Apps', icon: 'layers' },
] as const

export const services = [
  {
    icon: 'folder',
    title: 'SharePoint and SPFx development',
    description: 'Reorganize sites, libraries and permissions, and build modular SharePoint Framework (SPFx) web parts that keep operational data inside your Microsoft 365 environment.',
  },
  {
    icon: 'flow',
    title: 'Power Platform and automation',
    description: 'Build Power Apps and Power Automate workflows, trace failed runs, repair stalled approval routes and add alerts so the right owner knows when a request needs attention.',
  },
  {
    icon: 'cloud',
    title: 'Microsoft 365 consulting',
    description: 'Review your tenant structure, permissions and handoff processes to give IT and operations teams a clear, prioritized plan for stabilizing Microsoft 365.',
  },
  {
    icon: 'layers',
    title: 'Custom business applications',
    description: 'Replace scattered spreadsheets and email tracking with focused internal apps for equipment registers, intake requests and operational tracking—delivered with documentation for your team.',
  },
] as const

export const projectExamples = [
  {
    title: 'Finding where approvals stalled',
    problem: 'When a critical approval stopped moving, no one knew which step had failed or who could fix it.',
    work: 'We traced the Power Automate flow from submission to approval, simplified its conditions and clarified who owned each step. The team could then troubleshoot failed requests on its own.',
  },
  {
    title: 'Tracking work across handoffs',
    problem: 'Teams used separate spreadsheets, SharePoint lists and emails to track the same process. Each handoff meant checking several places for the latest status.',
    work: 'We mapped each handoff and designed a shared Microsoft 365 workflow. Staff could see who owned the next step and which requests needed follow-up.',
  },
  {
    title: 'Making access changes easier to audit',
    problem: 'Access to apps and reports depended on individual administrators repeating the same steps for each person.',
    work: 'We connected team membership to role-based permissions and automated recurring changes. Administrators gained a consistent process they could review and audit.',
  },
]

export const engagementOptions = [
  {
    title: 'Microsoft 365 Systems Review',
    summary: 'We review your sites, permissions and workflows and give you a prioritized list of fixes.',
    price: '$1,500',
  },
  {
    title: 'Workflow Rescue & Cleanup',
    summary: 'We repair an unreliable process, test the changes and document how your team can maintain it.',
    price: '$3,500',
  },
  {
    title: 'Business Process Solution',
    summary: 'We design, build and hand over a custom app or workflow for one business process.',
    price: '$6,000',
  },
]

export function consultationLink(topic: string) {
  const body = 'Hello SLIMZZ,\n\nI’d like to discuss ' + topic + '.\n\nHere’s what our team needs help with:\n'
  return 'mailto:' + email + '?subject=' + encodeURIComponent('Consultation request | ' + topic)
    + '&body=' + encodeURIComponent(body)
}
