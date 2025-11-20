export enum UserRole {
  REQUESTER = 'REQUESTER',
  SITE_MANAGER = 'SITE_MANAGER',
  LOGISTICS_MANAGER = 'LOGISTICS_MANAGER'
}

export enum RequestStatus {
  PENDING_SITE_APPROVAL = 'PENDING_SITE_APPROVAL',
  PENDING_LOGISTICS_APPROVAL = 'PENDING_LOGISTICS_APPROVAL',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum FuelType {
  DIESEL = 'Diesel',
  UNLEADED = 'Unleaded',
  GASOLINE = 'Gasoline'
}

export enum EfficiencyUnit {
  KM_PER_L = 'Km/L',
  L_PER_HR = 'L/hr'
}

export interface EquipmentDefinition {
  id: string;
  name: string;
  fuelType: FuelType;
  tankCapacity: number;
  totalGaugeBars: number;
  standardEfficiency: number;
  efficiencyUnit: EfficiencyUnit;
}

export interface AIAnalysis {
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  reasoning: string;
  recommendation: string;
}

export interface SiteManagerVerification {
  supplierName: string;
  lastRefuelDate: string;
  lastRefuelQuantity: number;
  lastRefuelOdometer: number; // SMR or Odometer
  currentOdometer: number; // SMR or Odometer
  lastRefuelGaugeBars: number;
  currentGaugeBars: number;
  proofReceipt: string | null; // Base64 image
  proofGaugeBeforeRefuel: string | null; // Base64 image
  proofGaugeAfterRefuel: string | null; // Base64 image
  proofGaugeCurrent: string | null; // Base64 image
  timestamp: string;
}

export interface FuelRequest {
  id: string;
  projectName: string;
  equipmentName: string;
  fuelType: FuelType;
  purpose: string;
  quantity: number;
  unit: string;
  status: RequestStatus;
  requesterName: string;
  createdAt: string;
  siteManagerVerification?: SiteManagerVerification;
  aiAnalysis?: AIAnalysis;
  approvalHistory: {
    role: UserRole;
    action: 'APPROVED' | 'REJECTED' | 'CREATED';
    timestamp: string;
    note?: string;
  }[];
}