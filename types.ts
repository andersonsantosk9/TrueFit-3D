export type PlanType = 'B2C' | 'B2B';

export interface Feature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: Feature[];
  highlight?: boolean;
  cta: string;
}

export interface BodyMeasurements {
  shoulders: string;
  chest: string;
  waist: string;
  hips: string;
}

export interface FitAnalysisResult {
  sizeRecommendation: string;
  confidence: number;
  fitAnalysis: string;
  styleAdvice: string;
  estimatedMeasurements?: BodyMeasurements;
}
