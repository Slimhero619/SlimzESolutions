export const companyName = 'SLIMZZ Enterprise Solutions'
export const tagline = 'Precision over noise. Simplicity over chaos.'
export const email = 'slimzztv@outlook.com'

export const navItems = [
  { label: 'Services', href: '/#services' },
  { label: 'Demos', href: '/demos/' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '#contact' },
]

export const capabilities = [
  { label: 'Microsoft 365 Integration', icon: 'grid' },
  { label: 'Cloud Architecture', icon: 'cloud' },
  { label: 'Precision Automation', icon: 'automation' },
  { label: 'Enterprise Security', icon: 'shield' },
] as const

export const services = [
  {
    icon: 'layers',
    title: 'Custom business apps',
    description: 'Give your team one place to log equipment, submit requests or track approvals. We build apps in Power Apps and the SharePoint Framework.',
  },
  {
    icon: 'flow',
    title: 'Workflow automation',
    description: 'We trace failed Power Automate runs, repair approval routes and add alerts so the right person knows when a request needs attention.',
  },
  {
    icon: 'folder',
    title: 'SharePoint governance',
    description: 'We reorganize sites and libraries, review permissions and help site owners keep documents easy to find and access up to date.',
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
