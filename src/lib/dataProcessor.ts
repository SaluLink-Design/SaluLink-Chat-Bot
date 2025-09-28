import Papa from 'papaparse';
import { ChronicCondition, TreatmentBasket, DiagnosticProcedure, OngoingManagementProcedure } from '@/types';

export class DataProcessor {
  private chronicConditions: ChronicCondition[] = [];
  private treatmentBaskets: TreatmentBasket[] = [];

  async loadData() {
    try {
      // Load chronic conditions
      const conditionsResponse = await fetch('/data/HEART AND VASCULATURE CHRONIC CONDITIONS.csv');
      const conditionsText = await conditionsResponse.text();
      const conditionsData = Papa.parse(conditionsText, { header: true });
      
      this.chronicConditions = conditionsData.data
        .filter((row: any) => row['CHRONIC CONDITIONS'] && row['CHRONIC CONDITIONS'].trim() !== '')
        .map((row: any) => ({
          condition: row['CHRONIC CONDITIONS'].trim(),
          icd10Code: row['']?.trim() || '',
          description: row['']?.trim() || ''
        }));

      // Load treatment baskets
      const treatmentResponse = await fetch('/data/Heart and vasculatore treatment basket.csv');
      const treatmentText = await treatmentResponse.text();
      const treatmentData = Papa.parse(treatmentText, { header: true });
      
      this.processTreatmentBaskets(treatmentData.data);
      
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  private processTreatmentBaskets(data: any[]) {
    const baskets: { [key: string]: TreatmentBasket } = {};
    
    data.forEach((row: any) => {
      const condition = row['CONDITION']?.trim();
      if (!condition || condition === 'CONDITION') return;

      if (!baskets[condition]) {
        baskets[condition] = {
          condition,
          diagnosticBasket: [],
          ongoingManagementBasket: [],
          numberOfSpecialists: 0
        };
      }

      // Process diagnostic basket
      if (row['PROCEDURE OR TEST DESCRIPTION'] && row['PROCEDURE OR TEST CODE']) {
        baskets[condition].diagnosticBasket.push({
          description: row['PROCEDURE OR TEST DESCRIPTION'],
          code: row['PROCEDURE OR TEST CODE'],
          numberOfProcedures: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER']) || 0
        });
      }

      // Process ongoing management basket
      if (row['PROCEDURE OR TEST DESCRIPTION.1'] && row['PROCEDURE OR TEST CODE.1']) {
        baskets[condition].ongoingManagementBasket.push({
          description: row['PROCEDURE OR TEST DESCRIPTION.1'],
          code: row['PROCEDURE OR TEST CODE.1'],
          numberOfProcedures: parseInt(row['NUMBER OF PROCEDURES OR TESTS WE COVER.1']) || 0
        });
      }

      // Set number of specialists
      if (row['NUMBER OF SPECIALISTS WE COVER EACH YEAR']) {
        baskets[condition].numberOfSpecialists = parseInt(row['NUMBER OF SPECIALISTS WE COVER EACH YEAR']) || 0;
      }
    });

    this.treatmentBaskets = Object.values(baskets);
  }

  findConditionMatches(query: string): ChronicCondition[] {
    const normalizedQuery = query.toLowerCase();
    
    return this.chronicConditions.filter(condition => 
      condition.condition.toLowerCase().includes(normalizedQuery) ||
      condition.description.toLowerCase().includes(normalizedQuery) ||
      condition.icd10Code.toLowerCase().includes(normalizedQuery)
    );
  }

  getTreatmentBasket(condition: string): TreatmentBasket | null {
    return this.treatmentBaskets.find(basket => 
      basket.condition.toLowerCase().includes(condition.toLowerCase())
    ) || null;
  }

  getAllConditions(): ChronicCondition[] {
    return this.chronicConditions;
  }

  getAllTreatmentBaskets(): TreatmentBasket[] {
    return this.treatmentBaskets;
  }
}

export const dataProcessor = new DataProcessor();
