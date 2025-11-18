export type ProjectStatus = 'active' | 'completed' | 'on-hold' | 'cancelled'
export type TaskStatus = 'todo' | 'in-progress' | 'done'
export type NotificationType = 'email' | 'whatsapp'
export type NotificationStatus = 'sent' | 'failed' | 'pending'

export interface Project {
  id: string
  name: string
  client: string
  address: string
  start_date: string
  end_date: string
  budget: number | null
  status: ProjectStatus
  contact_name: string | null
  contact_email: string | null
  contact_phone: string | null
  public_token: string
  created_by: string | null
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  project_id: string
  title: string
  description: string | null
  assignee: string | null
  due_date: string | null
  status: TaskStatus
  progress: number
  sort_order: number
  created_at: string
  updated_at: string
}

export interface ProjectImage {
  id: string
  project_id: string
  url: string
  caption: string | null
  uploaded_by: string | null
  uploaded_at: string
}

export interface Milestone {
  id: string
  project_id: string
  title: string
  description: string | null
  target_date: string | null
  completed: boolean
  completed_at: string | null
  notify_client: boolean
  created_at: string
}

export interface Notification {
  id: string
  project_id: string | null
  milestone_id: string | null
  type: NotificationType
  recipient: string
  message: string
  sent_at: string
  status: NotificationStatus
}

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: Project
        Insert: Omit<Project, 'id' | 'created_at' | 'updated_at' | 'public_token'>
        Update: Partial<Omit<Project, 'id' | 'created_at' | 'public_token'>>
      }
      tasks: {
        Row: Task
        Insert: Omit<Task, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Task, 'id' | 'created_at'>>
      }
      project_images: {
        Row: ProjectImage
        Insert: Omit<ProjectImage, 'id' | 'uploaded_at'>
        Update: Partial<Omit<ProjectImage, 'id' | 'uploaded_at'>>
      }
      milestones: {
        Row: Milestone
        Insert: Omit<Milestone, 'id' | 'created_at'>
        Update: Partial<Omit<Milestone, 'id' | 'created_at'>>
      }
      notifications: {
        Row: Notification
        Insert: Omit<Notification, 'id' | 'sent_at'>
        Update: Partial<Omit<Notification, 'id' | 'sent_at'>>
      }
    }
  }
}
