export type BugStatus = 'Open' | 'Resolved' | 'Rejected' | 'Closed' | 'Re-Open'
export type BugType = 'Bug' | 'Enhancement'
export type Priority = 'Low' | 'Medium' | 'High' | 'Critical'
export type Source = 'Web' | 'Mobile App' | 'API' | 'Other'
export type Complexity = 'Low' | 'Medium' | 'High'
export type UserRole = 'Bug Reporter' | 'Developer'

export interface ApiBug {
  ulb_name: string
  reported_by: string
  user_role: string
  screenshots: any
  id: number,
  tracking_no: string
  entry_type: string | null
  module_id: number
  module_name: string | null
  priority: string | null
  source: string | null
  title: string
  description: string
  status: string
  action_status: number
  entry_role_id: number | null
  entry_role_name: string | null
  entry_user_id: number | null
  entry_user_name: string | null
  created_at: string
  updated_at: string
  complexity: string | null
  image: Array<{ document_url: string }>
}

export interface BugPagination {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface BugListResponse {
  status: boolean
  message: string
  data: {
    list: ApiBug[]
    pagination: BugPagination
  }
}

export interface Bug {
  id: string
  title: string
  description: string
  type: BugType
  module: string
  priority: Priority
  status: BugStatus
  source: Source
  complexity?: Complexity
  screenshots: string[]
  reportedBy: string
  reportedByRole: UserRole
  assignedTo?: string
  createdDate: string
  updatedDate: string
  resolutionSummary?: string
  rejectionReason?: string
}

export interface BugActivity {
  id: string
  bugId: string
  action: string
  description: string
  performedBy: string
  performedByRole: UserRole
  timestamp: string
  oldStatus?: BugStatus
  newStatus?: BugStatus
}

export interface BugComment {
  id: string
  bugId: string
  comment: string
  author: string
  authorRole: UserRole
  timestamp: string
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  accountCreated: string
}

export interface BugStats {
  total: number
  open: number
  resolved: number
  rejected: number
  closed: number
  reopen: number
}

export interface ChartData {
  label: string
  value: number
  color: string
}