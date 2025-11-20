import { AIAnalysis, FuelType } from "../types";

// AI Service Disabled to prevent delays
export const analyzeFuelRequest = async (
  projectName: string,
  equipment: string,
  fuelType: FuelType,
  purpose: string,
  quantity: number
): Promise<AIAnalysis | undefined> => {
  return undefined;
};