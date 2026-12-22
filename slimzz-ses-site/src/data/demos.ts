export interface Demo {
  slug: 'asset-manager' | 'canvas' | 'model-driven'
  label: string
  icon: 'folder' | 'phone' | 'layers'
  title: string
  summary: string
  platform: string
  features: string[]
  screens: { label: string, file: string, alt: string }[]
}

export const assetManager: Demo = {
  slug: 'asset-manager',
  label: 'SPFx',
  icon: 'folder',
  title: 'SES Asset Manager',
  summary: 'See who has each piece of equipment, where it is and what’s available for the next job.',
  platform: 'SharePoint Framework (SPFx)',
  features: [
    'Search 25 fictional sample assets by tag, name or assignee.',
    'Update locations, assignments and maintenance status locally in your browser.',
    'Create categories and configure required custom fields for each asset type.',
  ],
  screens: [
    { label: 'Overview', file: 'overview.webp', alt: 'Equipment totals, status filters and a searchable inventory table.' },
    { label: 'Asset form', file: 'form.webp', alt: 'Editing a sample service van with its own VIN, mileage and registration fields.' },
    { label: 'Settings', file: 'settings.webp', alt: 'Form settings for adding and reordering vehicle fields.' },
    { label: 'Mobile', file: 'mobile.webp', alt: 'The inventory dashboard on a phone after adding a vehicle.' },
  ],
}

export const canvas: Demo = {
  slug: 'canvas',
  label: 'Canvas app',
  icon: 'phone',
  title: 'Equipment Request',
  summary: 'Request equipment from your phone or desktop and track the decision in the same app.',
  platform: 'Power Apps · Canvas app simulation',
  features: [
    'Choose a laptop, monitor or headset.',
    'Select an office and a reason for the request.',
    'Submit it, then switch to the model-driven app to review it.',
  ],
  screens: [
    { label: 'Request form', file: 'form.webp', alt: 'A canvas app simulation with three equipment choices, an office selector and recent requests.' },
    { label: 'Submitted', file: 'submitted.webp', alt: 'A new laptop request ready for review alongside the employee’s request history.' },
  ],
}

export const modelDriven: Demo = {
  slug: 'model-driven',
  label: 'Model-driven app',
  icon: 'layers',
  title: 'Request Manager',
  summary: 'Review incoming requests in a simulation of a Dataverse workflow.',
  platform: 'Power Apps · Model-driven app simulation',
  features: [
    'Search by employee, equipment or request number.',
    'Filter the queue and assign a reviewer.',
    'Approve or decline a request. View Avery’s decisions in the canvas app.',
  ],
  screens: [
    { label: 'Review queue', file: 'queue.webp', alt: 'A model-driven app simulation with an equipment request queue and the selected record’s review stage.' },
    { label: 'Decision', file: 'decision.webp', alt: 'The selected monitor request after approval with the final stage highlighted.' },
  ],
}

export const demos = [assetManager, canvas, modelDriven]
