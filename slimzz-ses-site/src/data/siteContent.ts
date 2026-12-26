export const companyName = 'SLIMZZ Enterprise Solutions'
export const tagline = 'Precision over noise. Simplicity over chaos.'
export const email = 'slimzztv@outlook.com'

export const navItems = [
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Demos', href: '/demos/' },
  { label: 'Resources', href: '/#resources' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '#contact' },
]

export const capabilities = [
  { label: 'Canvas apps', icon: 'phone' },
  { label: 'Model-driven apps & Dataverse', icon: 'layers' },
  { label: 'SharePoint & SPFx', icon: 'folder' },
  { label: 'Power Automate', icon: 'flow' },
] as const

export const services = [
  {
    icon: 'phone',
    title: 'Canvas app development',
    description: 'Give employees a mobile or desktop app for inspections, requests and approvals. We design each screen around the task and connect it to SharePoint or Dataverse.',
    demo: { href: '/demos/?app=canvas', label: 'Try the canvas app' },
  },
  {
    icon: 'layers',
    title: 'Model-driven apps (MDAs)',
    description: 'Manage contracts, cases or service requests in Power Apps. We build Dataverse tables, forms, views and security roles so each team can work from the same records.',
    demo: { href: '/demos/?app=model-driven', label: 'Try the model-driven app' },
  },
  {
    icon: 'folder',
    title: 'SharePoint and SPFx',
    description: 'Organize sites, libraries and permissions. Add custom SharePoint Framework (SPFx) web parts so staff can track inventory or manage work directly on a SharePoint page.',
    demo: { href: '/demos/', label: 'Try Asset Manager' },
  },
  {
    icon: 'flow',
    title: 'Power Automate',
    description: 'Route requests to the right reviewer, send reminders and flag overdue work. We also trace failed runs and repair approval flows that have stalled.',
    demo: { href: '/#resources', label: 'Get the handover worksheet' },
  },
  {
    icon: 'chart',
    title: 'Power BI reporting',
    description: 'See how many requests are open, where work slows down and which teams need help. We build data models, DAX measures and reports around the questions you need answered.',
  },
  {
    icon: 'cloud',
    title: 'Microsoft 365 consulting',
    description: 'Review your tenant structure, permissions and handoff processes to give IT and operations teams a clear, prioritized plan for stabilizing Microsoft 365.',
  },
] as const

export const projectExamples = [
  {
    title: 'Replacing three forms with one canvas app',
    problem: 'An employee recognition program used three separate forms. Staff needed one place to submit nominations and track each award.',
    work: 'Anthony built a Power Apps canvas app that brings nomination, HR review, award selection and fulfillment into one process. Staff can look up employees and see which requests are ready for purchase.',
  },
  {
    title: 'Managing access to a model-driven app',
    problem: 'Administrators needed a consistent way to give different teams the right access as people changed roles.',
    work: 'Anthony configured Dataverse teams linked to Microsoft Entra security groups. Each team has the security roles its members need, so administrators can manage access through group membership.',
  },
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
    price: '$1,250',
  },
  {
    title: 'Workflow Rescue & Cleanup',
    summary: 'We repair an unreliable process, test the changes and document how your team can maintain it.',
    price: '$2,750',
  },
  {
    title: 'Business Process Solution',
    summary: 'We design, build and hand over a custom app or workflow for one business process.',
    price: '$5,000',
  },
]

export function consultationLink(topic: string) {
  const body = 'Hello SLIMZZ,\n\nI’d like to discuss ' + topic + '.\n\nHere’s what our team needs help with:\n'
  return 'mailto:' + email + '?subject=' + encodeURIComponent('Consultation request | ' + topic)
    + '&body=' + encodeURIComponent(body)
}
