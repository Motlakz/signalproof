// @signalproof/types
// Shared TypeScript types for signalproof

// Placeholder exports - will be implemented in Phase 3

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'new' | 'acknowledged' | 'in-progress' | 'waiting' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'critical';
  appId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Feedback {
  id: string;
  rating: number;
  content: string;
  appId: string;
  createdAt: string;
}

export interface Suggestion {
  id: string;
  title: string;
  description: string;
  stage: 'new' | 'planned' | 'in-progress' | 'completed' | 'declined';
  votes: number;
  appId: string;
  createdAt: string;
}

export interface Decision {
  id: string;
  title: string;
  description: string;
  status: 'proposed' | 'approved' | 'declined' | 'shipped';
  expectedImpact: string;
  actualImpact?: string;
  createdAt: string;
}

// Re-export all types
export type { Ticket, Feedback, Suggestion, Decision };
