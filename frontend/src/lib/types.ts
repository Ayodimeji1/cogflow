export type DocumentStatus = 'ready' | 'processing' | 'failed'
export type MessageRole = 'user' | 'assistant'
export type Priority = 'high' | 'medium' | 'low'
export type Trend = 'up' | 'down' | 'stable'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Citation {
  id: string
  documentId: string
  pageNumber: number
  snippet: string
  score: number
}

export interface Message {
  id: string
  role: MessageRole
  content: string
  timestamp: string
  citations?: Citation[]
}

export interface ChatSession {
  id: string
  title?: string
  documentIds: string[]
  messages: Message[]
}

export interface StudyDocument {
  id: string
  title: string
  status: DocumentStatus
  pages: number
  uploadedAt: string
  topics: string[]
}

export interface Quiz {
  id: string
  documentIds: string[]
  topics: string[]
  difficulty: Difficulty
  questionCount: number
  completedAt?: string
  score?: number
}

export interface TopicMastery {
  topic: string
  score: number
  trend: Trend
  lastStudied: string
}

export interface TodayStats {
  focusMinutes: number
  sessionsCompleted: number
  recallScore: number
  streak: number
}

export interface DayHours {
  day: string
  hours: number
}

export interface Analytics {
  todayStats: TodayStats
  weeklyHours: DayHours[]
}

export interface StudyTask {
  id: string
  title: string
  dueDate: string
  priority: Priority
  completed: boolean
  topicTag: string
}

export interface User {
  id: string
  name: string
  level: number
  streak: number
  xp: number
  totalXp: number
  avatarUrl: string
}

export interface MockData {
  user: User
  documents: StudyDocument[]
  chatSessions: ChatSession[]
  quizzes: Quiz[]
  topicMastery: TopicMastery[]
  analytics: Analytics
  studyTasks: StudyTask[]
}
