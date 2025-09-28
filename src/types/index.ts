export interface ChronicCondition {
  condition: string;
  icd10Code: string;
  description: string;
}

export interface DiagnosticProcedure {
  description: string;
  code: string;
  numberOfProcedures: number;
}

export interface OngoingManagementProcedure {
  description: string;
  code: string;
  numberOfProcedures: number;
}

export interface TreatmentBasket {
  condition: string;
  diagnosticBasket: DiagnosticProcedure[];
  ongoingManagementBasket: OngoingManagementProcedure[];
  numberOfSpecialists: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  step?: number;
}

export interface ConversationStep {
  step: number;
  title: string;
  description: string;
  completed: boolean;
}

export interface ConditionMatch {
  condition: ChronicCondition;
  confidence: number;
}

export interface ICD10Match {
  code: string;
  description: string;
  condition: string;
}
