export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  organizer: string;
  participants: number;
  maxParticipants: number;
  notificationSent: boolean;
  checkInCount: number;
}

export interface ExamPlan {
  id: string;
  name: string;
  examDate: string;
  subjects: string[];
  totalTasks: number;
  completedTasks: number;
  countdown: number;
  dailyStudyHours: number;
}

export interface CareerRecord {
  id: string;
  company: string;
  position: string;
  status: 'applied' | 'interviewing' | 'offered' | 'rejected' | 'pending';
  applyDate: string;
  salary?: string;
  location?: string;
  nextStep?: string;
}

export interface Thesis {
  id: string;
  title: string;
  direction: string;
  currentStage: 'proposal' | 'midterm' | 'writing' | 'defense';
  milestones: { name: string; date: string; completed: boolean }[];
  checklistItems: { name: string; completed: boolean }[];
}

export interface TodoItem {
  id: string;
  title: string;
  category: 'activity' | 'exam' | 'career' | 'thesis' | 'academic';
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

export interface WorkflowStats {
  totalRuns: number;
  hoursSaved: number;
  activeWorkflows: number;
  completionRate: number;
}
