import { ChronicCondition, TreatmentBasket } from '@/types';

export class AIService {
  private modelPath: string;

  constructor() {
    // Path to the gpt-oss-20b model files
    this.modelPath = '/Users/tjmoipolai/Documents/hugging face test/gpt-oss-20b';
  }

  async generateResponse(
    userInput: string,
    condition?: ChronicCondition,
    treatmentBasket?: TreatmentBasket,
    currentStep: number = 0
  ): Promise<string> {
    // For now, we'll use a rule-based approach since we don't have the actual model running
    // In a production environment, you would integrate with the actual gpt-oss-20b model
    
    if (currentStep === 0) {
      return this.handleConditionIdentification(userInput);
    } else if (currentStep === 1 && condition) {
      return this.handleICD10Explanation(condition);
    } else if (currentStep === 2 && treatmentBasket) {
      return this.handleTreatmentBasketExplanation(treatmentBasket);
    } else {
      return this.handleFollowUpQuestion(userInput, condition, treatmentBasket);
    }
  }

  private handleConditionIdentification(input: string): string {
    const normalizedInput = input.toLowerCase();
    
    if (normalizedInput.includes('heart') || normalizedInput.includes('cardiac')) {
      return "I can help you with heart-related conditions. Are you looking for information about heart failure, cardiomyopathy, or coronary artery disease?";
    } else if (normalizedInput.includes('hypertension') || normalizedInput.includes('high blood pressure')) {
      return "I can provide information about hypertension and its treatment options. What specific aspect would you like to know about?";
    } else if (normalizedInput.includes('dysrhythmia') || normalizedInput.includes('arrhythmia')) {
      return "I can help with information about heart rhythm disorders. What type of dysrhythmia are you asking about?";
    } else {
      return "I can help you understand various heart and vascular conditions. Could you be more specific about what condition you're interested in?";
    }
  }

  private handleICD10Explanation(condition: ChronicCondition): string {
    return `The ICD-10 code ${condition.icd10Code} for ${condition.condition} is a standardized medical classification code. This code is essential for medical aid claims processing and ensures that your condition is properly recognized for coverage purposes. ${condition.description}`;
  }

  private handleTreatmentBasketExplanation(treatmentBasket: TreatmentBasket): string {
    const diagnosticCount = treatmentBasket.diagnosticBasket.length;
    const ongoingCount = treatmentBasket.ongoingManagementBasket.length;
    
    return `For ${treatmentBasket.condition}, your medical aid covers ${diagnosticCount} diagnostic procedures and ${ongoingCount} ongoing management procedures. This includes specialist consultations (${treatmentBasket.numberOfSpecialists} per year) and various tests and treatments. Check the sidebar for detailed procedure codes and coverage limits.`;
  }

  private handleFollowUpQuestion(
    input: string,
    condition?: ChronicCondition,
    treatmentBasket?: TreatmentBasket
  ): string {
    const normalizedInput = input.toLowerCase();
    
    if (normalizedInput.includes('cost') || normalizedInput.includes('price')) {
      return "I can show you what procedures are covered, but specific costs depend on your medical aid plan and provider. The procedure codes in the sidebar will help your healthcare provider submit accurate claims.";
    } else if (normalizedInput.includes('specialist') || normalizedInput.includes('doctor')) {
      return `Your medical aid covers ${treatmentBasket?.numberOfSpecialists || 0} specialist consultations per year for ${condition?.condition || 'this condition'}.`;
    } else if (normalizedInput.includes('test') || normalizedInput.includes('procedure')) {
      return "You can see all covered tests and procedures in the sidebar, including how many times each is covered per year. Each procedure has a specific code that your healthcare provider will use for claims.";
    } else {
      return "Is there anything specific about your condition or treatment coverage you'd like to know more about? I can help explain the ICD-10 codes, treatment options, or coverage details.";
    }
  }

  // Method to integrate with actual gpt-oss-20b model (for future implementation)
  private async callGPTModel(prompt: string): Promise<string> {
    // This would be implemented to actually call the gpt-oss-20b model
    // For now, we'll use the rule-based approach above
    throw new Error('GPT model integration not yet implemented');
  }
}

export const aiService = new AIService();
