export interface Calculation {
  id: string;
  type: string;
  input: Record<string, unknown>;
  result: unknown;
  timestamp: number;
}

export interface Favorite {
  id: string;
  type: string;
  name: string;
  icon: string;
}

export type Theme = 'light' | 'dark';

export interface CalculatorInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  category: string;
}
