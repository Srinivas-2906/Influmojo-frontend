// Updated Order Service for Frontend
// Uses centralized status transitions instead of direct updates
// Consumes timeline API for accurate order history

import { OrderStatus, ActorRole, OrderTransitionRequest, OrderEventRequest, OrderTimeline } from '../types/order';


class OrderService {
  private baseUrl: string;
  private token: string | null;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_API_URL || '/api';
    this.token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }

  private getHeaders(): HeadersInit {
    return {
      'Authorization': `Bearer ${this.token}`,
      'Content-Type': 'application/json'
    };
  }

  /**
   * Get order timeline (single source of truth)
   */
  async getOrderTimeline(orderId: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/${orderId}/timeline`, {
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch order timeline');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching order timeline:', error);
      throw error;
    }
  }

  /**
   * Get order status history for audit purposes
   */
  async getOrderStatusHistory(orderId: string): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/${orderId}/status-history`, {
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch status history');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching status history:', error);
      throw error;
    }
  }

  /**
   * Get valid transitions for an order
   */
  async getValidTransitions(orderId: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/${orderId}/valid-transitions`, {
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch valid transitions');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching valid transitions:', error);
      throw error;
    }
  }

  /**
   * Transition order status (centralized entry point)
   */
  async transitionOrderStatus(orderId: string, request: OrderTransitionRequest): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/${orderId}/transition`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(request)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to transition order status');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error transitioning order status:', error);
      throw error;
    }
  }

  /**
   * Log a non-status event
   */
  async logOrderEvent(orderId: string, request: OrderEventRequest): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/orders/${orderId}/event`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(request)
      });

      if (!response.ok) {
        throw new Error('Failed to log order event');
      }
    } catch (error) {
      console.error('Error logging order event:', error);
      throw error;
    }
  }

  /**
   * Creator accepts order
   */
  async acceptOrder(orderId: string, notes?: string): Promise<any> {
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.ACCEPTED,
      reason: 'CREATOR_ACCEPTED',
      note: notes
    });
  }

  /**
   * Creator declines order
   */
  async declineOrder(orderId: string, reason: string): Promise<any> {
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.REJECTED,
      reason: 'CREATOR_DECLINED',
      note: reason
    });
  }

  /**
   * Creator submits script
   */
  async submitScript(orderId: string, scriptUrl: string, notes?: string): Promise<any> {
    // Log the script submission event
    await this.logOrderEvent(orderId, {
      type: 'SCRIPT_SUBMITTED',
      metadata: {
        scriptUrl,
        notes
      }
    });

    // Transition to script review status
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.REVIEW,
      reason: 'SCRIPT_SUBMITTED',
      note: notes,
      context: {
        scriptUrl
      }
    });
  }

  /**
   * Agent approves script
   */
  async approveScript(orderId: string, notes?: string): Promise<any> {
    // Log the script approval event
    await this.logOrderEvent(orderId, {
      type: 'SCRIPT_APPROVED',
      metadata: {
        notes
      }
    });

    // Transition to in progress
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.IN_PROGRESS,
      reason: 'SCRIPT_APPROVED',
      note: notes
    });
  }

  /**
   * Creator submits deliverables
   */
  async submitDeliverables(orderId: string, deliverableUrl: string, metadata?: any): Promise<any> {
    // Log the deliverable submission event
    await this.logOrderEvent(orderId, {
      type: 'DELIVERABLE_SUBMITTED',
      metadata: {
        deliverableUrl,
        ...metadata
      }
    });

    // Transition to review status
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.REVIEW,
      reason: 'DELIVERABLE_SUBMITTED',
      context: {
        deliverableUrl
      }
    });
  }

  /**
   * Brand requests revision
   */
  async requestRevision(orderId: string, feedback: string, changes: string[]): Promise<any> {
    // Log the revision request event
    await this.logOrderEvent(orderId, {
      type: 'REVISION_REQUESTED',
      metadata: {
        feedback,
        changes
      }
    });

    // Transition to revision requested status
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.REVISION_REQUESTED,
      reason: 'REVISION_REQUESTED',
      note: feedback,
      context: {
        changes
      }
    });
  }

  /**
   * Creator resubmits after revision
   */
  async resubmitDeliverables(orderId: string, deliverableUrl: string, metadata?: any): Promise<any> {
    // Log the resubmission event
    await this.logOrderEvent(orderId, {
      type: 'DELIVERABLE_RESUBMITTED',
      metadata: {
        deliverableUrl,
        ...metadata
      }
    });

    // Transition back to review
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.REVIEW,
      reason: 'DELIVERABLE_RESUBMITTED',
      context: {
        deliverableUrl
      }
    });
  }

  /**
   * Brand approves deliverables
   */
  async approveDeliverables(orderId: string, notes?: string, qualityScore?: number): Promise<any> {
    // Log the approval event
    await this.logOrderEvent(orderId, {
      type: 'DELIVERABLE_APPROVED',
      metadata: {
        qualityScore,
        notes
      }
    });

    // Transition to completed
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.COMPLETED,
      reason: 'DELIVERABLE_APPROVED',
      note: notes,
      metadata: {
        qualityScore
      }
    });
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId: string, reason: string): Promise<any> {
    return this.transitionOrderStatus(orderId, {
      toStatus: OrderStatus.CANCELLED,
      reason: 'ORDER_CANCELLED',
      note: reason
    });
  }

  /**
   * Get timeline statistics
   */
  async getTimelineStats(filters?: {
    startDate?: string;
    endDate?: string;
    status?: OrderStatus;
  }): Promise<any> {
    try {
      const params = new URLSearchParams();
      if (filters?.startDate) params.append('startDate', filters.startDate);
      if (filters?.endDate) params.append('endDate', filters.endDate);
      if (filters?.status) params.append('status', filters.status);

      const response = await fetch(`${this.baseUrl}/orders/timeline/stats?${params}`, {
        headers: this.getHeaders()
      });

      if (!response.ok) {
        throw new Error('Failed to fetch timeline stats');
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching timeline stats:', error);
      throw error;
    }
  }
}

export default new OrderService();
