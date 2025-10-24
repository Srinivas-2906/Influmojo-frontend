// Order Types for Frontend
// Matches backend enums and models

export enum OrderStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED', 
  REJECTED = 'REJECTED',
  CONFIRMED = 'CONFIRMED',
  IN_PROGRESS = 'IN_PROGRESS',
  REVIEW = 'REVIEW',
  REVISION_REQUESTED = 'REVISION_REQUESTED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}

export enum ActorRole {
  SYSTEM = 'SYSTEM',
  BRAND = 'BRAND', 
  CREATOR = 'CREATOR',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN'
}

export interface OrderStatusHistory {
  id: string;
  orderId: string;
  fromStatus?: OrderStatus;
  toStatus: OrderStatus;
  changedAt: string;
  actorId?: string;
  actorRole: ActorRole;
  reason?: string;
  note?: string;
  metadata?: any;
}

export interface OrderEvent {
  id: string;
  orderId: string;
  type: string;
  occurredAt: string;
  actorId?: string;
  actorRole: ActorRole;
  metadata?: any;
}

export interface TimelineItem {
  kind: 'STATUS' | 'EVENT';
  id: string;
  at: string;
  status?: OrderStatus;
  fromStatus?: OrderStatus;
  type?: string;
  actorRole: ActorRole;
  actorId?: string;
  reason?: string;
  note?: string;
  metadata?: any;
}

export interface OrderTimeline {
  order: {
    id: string;
    status: OrderStatus;
    createdAt: string;
  };
  items: TimelineItem[];
}

export interface OrderTransitionRequest {
  toStatus: OrderStatus;
  reason?: string;
  note?: string;
  metadata?: Record<string, any>;
  context?: Record<string, any>;
}

export interface OrderEventRequest {
  type: string;
  metadata?: Record<string, any>;
}
