
export interface TransactionData {
  Time: number;
  Amount: number;
  [key: string]: number; // For V1 - V28
}

export enum AnalysisDecision {
  APPROVE = 'APPROVE',
  BLOCK = 'BLOCK',
  REVIEW = 'REVIEW'
}

export interface AnalysisResult {
  probability: number;
  decision: AnalysisDecision;
  timestamp: string;
  latency: number;
  explanation?: string;
}

export interface VariableState {
  label: string;
  value: number;
}
