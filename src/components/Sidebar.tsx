'use client';

import { ChronicCondition, TreatmentBasket } from '@/types';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  selectedCondition?: ChronicCondition;
  treatmentBasket?: TreatmentBasket;
  currentStep: number;
}

export default function Sidebar({ selectedCondition, treatmentBasket, currentStep }: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    condition: true,
    diagnostic: false,
    ongoing: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Reference Panel</h2>
        
        {/* Step 1: Condition Information */}
        {currentStep >= 1 && selectedCondition && (
          <div className="mb-6">
            <button
              onClick={() => toggleSection('condition')}
              className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-2"
            >
              <span>Condition Information</span>
              {expandedSections.condition ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
            
            {expandedSections.condition && (
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <h3 className="font-medium text-gray-900 mb-2">{selectedCondition.condition}</h3>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-gray-600">ICD-10 Code:</span>
                    <span className="ml-2 text-sm text-gray-900">{selectedCondition.icd10Code}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">Description:</span>
                    <p className="text-sm text-gray-900 mt-1">{selectedCondition.description}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 3: Treatment Baskets */}
        {currentStep >= 3 && treatmentBasket && (
          <div className="space-y-4">
            {/* Diagnostic Basket */}
            <div>
              <button
                onClick={() => toggleSection('diagnostic')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-2"
              >
                <span>Diagnostic Basket</span>
                {expandedSections.diagnostic ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              
              {expandedSections.diagnostic && (
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="space-y-3">
                    {treatmentBasket.diagnosticBasket.map((procedure, index) => (
                      <div key={index} className="border-b border-gray-100 pb-2 last:border-b-0">
                        <div className="font-medium text-sm text-gray-900">{procedure.description}</div>
                        <div className="text-xs text-gray-600 mt-1">
                          Code: {procedure.code} | Covered: {procedure.numberOfProcedures} times
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Ongoing Management Basket */}
            <div>
              <button
                onClick={() => toggleSection('ongoing')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-2"
              >
                <span>Ongoing Management Basket</span>
                {expandedSections.ongoing ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
              
              {expandedSections.ongoing && (
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="space-y-3">
                    {treatmentBasket.ongoingManagementBasket.map((procedure, index) => (
                      <div key={index} className="border-b border-gray-100 pb-2 last:border-b-0">
                        <div className="font-medium text-sm text-gray-900">{procedure.description}</div>
                        <div className="text-xs text-gray-600 mt-1">
                          Code: {procedure.code} | Covered: {procedure.numberOfProcedures} times
                        </div>
                      </div>
                    ))}
                    {treatmentBasket.numberOfSpecialists > 0 && (
                      <div className="pt-2 border-t border-gray-200">
                        <div className="text-sm font-medium text-gray-900">
                          Specialists Covered: {treatmentBasket.numberOfSpecialists} per year
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Empty state */}
        {currentStep < 1 && (
          <div className="text-center text-gray-500 py-8">
            <p>Start a conversation to see condition information here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
