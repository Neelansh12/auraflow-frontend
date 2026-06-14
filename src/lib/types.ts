// Path: auraflow-frontend/src/lib/types.ts
// Purpose: Shared TypeScript interfaces mirroring backend Mongoose models

export type LoyaltyTier = "Bronze" | "Silver" | "Gold" | "Platinum";
export type CampaignChannel = "EMAIL" | "SMS" | "WHATSAPP" | "PUSH";
export type CampaignStatus = "ACTIVE" | "COMPLETED" | "FAILED";
export type EventType = "SENT" | "DELIVERED" | "OPENED" | "READ" | "CLICKED" | "FAILED" | "PURCHASED";

export interface Customer {
  _id: string;
  customerId: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  age?: number;
  gender?: "Male" | "Female" | "Other";
  preferredCategory?: string;
  totalSpend: number;
  orderCount: number;
  lastOrderDate?: string;
  loyaltyTier: LoyaltyTier;
  createdAt: string;
}

export interface Order {
  _id: string;
  orderId: string;
  customerId: string;
  productName: string;
  category: string;
  amount: number;
  purchaseDate: string;
}

export interface Campaign {
  _id: string;
  campaignName: string;
  objective: string;
  naturalLanguageQuery: string;
  audienceSize: number;
  audienceFilter: Record<string, unknown>;
  channel: CampaignChannel;
  message: string;
  status: CampaignStatus;
  aiReasoning?: string;
  createdAt: string;
  metrics?: {
    deliveryRate: number;
    failureRate: number;
    clickRate: number;
    health: string;
    healthColor: string;
  };
}

export interface CommunicationEvent {
  eventType: EventType;
  timestamp: string;
}

export interface Communication {
  _id: string;
  customerId: string;
  campaignId: string;
  channel: string;
  message: string;
  status: string;
  events: CommunicationEvent[];
  createdAt: string;
}

// ─── API Response Wrappers ────────────────────────────────────────────────────

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
}

// ─── Audience Builder ─────────────────────────────────────────────────────────

export interface AudienceResult {
  audienceSize: number;
  filter: Record<string, unknown>;
  reasoning: string;
  naturalLanguageExplanation: string;
  sampleCustomers: Pick<Customer, "name" | "email" | "loyaltyTier" | "totalSpend">[];
}

// ─── Analytics ────────────────────────────────────────────────────────────────

export interface CampaignAnalytics {
  campaignId: string;
  campaignName: string;
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  totalFailed: number;
  totalPurchased: number;
  deliveryRate: number;
  openRate: number;
  clickRate: number;
  conversionRate: number;
  stats: Record<string, number>;
}

// ─── AI Intelligence Report ───────────────────────────────────────────────────

export interface InsightItem {
  title: string;
  description: string;
  metric: string;
  trend: "up" | "down" | "stable";
}

export interface RecommendationItem {
  action: string;
  reason: string;
  priority: "high" | "medium" | "low";
}

export interface CustomerIntelligenceReport {
  _id?: string;
  generatedAt?: string;
  insights: InsightItem[];
  recommendations: RecommendationItem[];
  riskAlert: string | null;
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export interface DashboardStats {
  totalCustomers: number;
  totalCampaigns: number;
  activeCampaigns: number;
  totalRevenue: number;
  avgEngagementRate: number;
  recentCampaigns: Campaign[];
}

export interface GeneratedMessage {
  subject: string | null;
  message: string;
  callToAction: string;
  tone: string;
  personalizationNote?: string;
}

export type IntelligenceReport = CustomerIntelligenceReport;
export type AnalyticsData = CampaignAnalytics;
export type CustomerStats = DashboardStats;