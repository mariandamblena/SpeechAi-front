export interface ContactModel {
  contact_id: string
  name: string
  phones: string[]
  current_phone?: string
  email?: string
  variables?: Record<string, any>
}

export interface CallResult {
  call_id?: string
  call_status?: string
  duration_ms?: number
  transcript?: string
  analysis?: Record<string, any>
  call_cost?: { combined_cost: number; currency: string }
  ended_at?: string
}

export interface JobModel {
  _id: string
  batch_id: string
  status: string
  attempts: number
  reserved_until?: string
  contact: ContactModel
  payload?: Record<string, any>
  call_result?: CallResult
  created_at?: string
}

export interface BatchModel {
  batch_id: string
  name: string
  description?: string
  is_active?: boolean
  priority?: number
  created_at?: string
  scheduled_start?: string
  stats?: Record<string, any>
}
