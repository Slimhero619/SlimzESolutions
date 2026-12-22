export interface EquipmentRequest {
  id: string
  employee: string
  item: string
  location: string
  purpose: string
  status: 'Pending' | 'Approved' | 'Declined'
  owner: string
}

export const employee = 'Avery Brooks'

export const sampleRequests: EquipmentRequest[] = [
  { id: 'REQ-1045', employee, item: 'Monitor', location: 'Miami', purpose: 'New workstation', status: 'Pending', owner: 'Jordan Lee' },
  { id: 'REQ-1044', employee: 'Kai Reed', item: 'Laptop', location: 'Tampa', purpose: 'Equipment replacement', status: 'Pending', owner: 'Morgan Chen' },
  { id: 'REQ-1043', employee: 'Mia Grant', item: 'Headset', location: 'Orlando', purpose: 'Client meetings', status: 'Approved', owner: 'Jordan Lee' },
  { id: 'REQ-1042', employee: 'Dev Harris', item: 'Monitor', location: 'Miami', purpose: 'New workstation', status: 'Declined', owner: 'Riley Shaw' },
  { id: 'REQ-1041', employee, item: 'Headset', location: 'Miami', purpose: 'Client meetings', status: 'Approved', owner: 'Morgan Chen' },
]
