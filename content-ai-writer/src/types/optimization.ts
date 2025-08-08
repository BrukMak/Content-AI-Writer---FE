export interface OptimizationResult {
  originalText: string;
  optimizedText: string;
}

export interface DiffPart {
  value: string;
  added?: boolean;
  removed?: boolean;
}


