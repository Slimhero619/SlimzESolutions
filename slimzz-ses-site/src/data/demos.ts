export interface Demo {
  slug: string
  title: string
  summary: string
  platform: string
  storageKey: string
  features: string[]
  screens: { label: string, file: string, alt: string }[]
}

// Keep each demo's standalone build, license notices and images in public/demos/<slug>/.
export const demos: Demo[] = [
  {
    slug: 'asset-manager',
    title: 'SES Asset Manager',
    summary: 'See who has each piece of equipment, where it is and what’s available for the next job.',
    platform: 'SharePoint Framework (SPFx)',
    storageKey: 'ses-demo-v1-preview',
    features: [
      'Search 25 sample assets by tag, name or assignee.',
      'Update locations, assignments and maintenance status.',
      'Create categories and choose required fields for each one.',
    ],
    screens: [
      { label: 'Overview', file: 'overview.webp', alt: 'Equipment totals, status filters and a searchable inventory table.' },
      { label: 'Asset form', file: 'form.webp', alt: 'Editing a sample service van with its own VIN, mileage and registration fields.' },
      { label: 'Settings', file: 'settings.webp', alt: 'Form settings for adding and reordering vehicle fields.' },
      { label: 'Mobile', file: 'mobile.webp', alt: 'The inventory dashboard on a phone after adding a vehicle.' },
    ],
  },
]
