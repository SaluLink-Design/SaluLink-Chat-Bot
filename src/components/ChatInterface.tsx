'use client';

import { useState, useEffect, useRef } from 'react';
import { ChatMessage, ChatMessageType, ConversationStep, ChronicCondition, TreatmentBasket } from '@/types';
import { dataProcessor } from '@/lib/dataProcessor';
import { aiService } from '@/lib/aiService';
import ChatMessageComponent from './ChatMessage';
import ChatInput from './ChatInput';
import StepIndicator from './StepIndicator';
import Sidebar from './Sidebar';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessageType[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCondition, setSelectedCondition] = useState<ChronicCondition | undefined>();
  const [treatmentBasket, setTreatmentBasket] = useState<TreatmentBasket | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const steps: ConversationStep[] = [
    {
      step: 1,
      title: 'Condition Identification',
      description: 'Tell us about your condition',
      completed: currentStep > 1
    },
    {
      step: 2,
      title: 'ICD-10 Code Explanation',
      description: 'Understanding your diagnosis code',
      completed: currentStep > 2
    },
    {
      step: 3,
      title: 'Treatment Basket',
      description: 'Coverage and treatment options',
      completed: currentStep > 3
    }
  ];

  useEffect(() => {
    // Load data on component mount
    dataProcessor.loadData();
    
    // Add welcome message
    const welcomeMessage: ChatMessageType = {
      id: '1',
      role: 'assistant',
      content: "Hello! I'm your Medical Aid Assistant. I can help you understand your conditions, ICD-10 codes, and what treatments are covered under your medical aid scheme. What condition would you like to learn about?",
      timestamp: new Date(),
      step: 1
    };
    setMessages([welcomeMessage]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      await processUserInput(content);
    } catch (error) {
      console.error('Error processing message:', error);
      const errorMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I encountered an error processing your request. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const processUserInput = async (input: string) => {
    try {
      // Use AI service to generate response
      const aiResponse = await aiService.generateResponse(
        input,
        selectedCondition,
        treatmentBasket,
        currentStep
      );

      // Step 1: Condition Identification
      if (currentStep === 0) {
        const matches = dataProcessor.findConditionMatches(input);
        
        if (matches.length > 0) {
          const bestMatch = matches[0];
          setSelectedCondition(bestMatch);
          setCurrentStep(1);
          
          const response: ChatMessageType = {
            id: Date.now().toString(),
            role: 'assistant',
            content: aiResponse,
            timestamp: new Date(),
            step: 1
          };
          setMessages(prev => [...prev, response]);

          // Move to step 2
          setTimeout(async () => {
            setCurrentStep(2);
            const icdResponse = await aiService.generateResponse(input, bestMatch, undefined, 2);
            const icdExplanation: ChatMessageType = {
              id: (Date.now() + 1).toString(),
              role: 'assistant',
              content: icdResponse,
              timestamp: new Date(),
              step: 2
            };
            setMessages(prev => [...prev, icdExplanation]);

            // Move to step 3
            setTimeout(async () => {
              const basket = dataProcessor.getTreatmentBasket(bestMatch.condition);
              if (basket) {
                setTreatmentBasket(basket);
                setCurrentStep(3);
                
                const treatmentResponse = await aiService.generateResponse(input, bestMatch, basket, 3);
                const treatmentMessage: ChatMessageType = {
                  id: (Date.now() + 2).toString(),
                  role: 'assistant',
                  content: treatmentResponse,
                  timestamp: new Date(),
                  step: 3
                };
                setMessages(prev => [...prev, treatmentMessage]);
              }
            }, 2000);
          }, 2000);
        } else {
          const response: ChatMessageType = {
            id: Date.now().toString(),
            role: 'assistant',
            content: aiResponse,
            timestamp: new Date()
          };
          setMessages(prev => [...prev, response]);
        }
      } else {
        // Handle follow-up questions
        const response: ChatMessageType = {
          id: Date.now().toString(),
          role: 'assistant',
          content: aiResponse,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, response]);
      }
    } catch (error) {
      console.error('Error processing AI response:', error);
      const errorMessage: ChatMessageType = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "I'm sorry, I encountered an error processing your request. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <Sidebar 
        selectedCondition={selectedCondition}
        treatmentBasket={treatmentBasket}
        currentStep={currentStep}
      />
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <h1 className="text-xl font-semibold text-gray-900">Medical Aid Assistant</h1>
          <p className="text-sm text-gray-600">Get help understanding your conditions and coverage</p>
        </div>

        {/* Step Indicator */}
        <div className="bg-gray-50 border-b border-gray-200 p-4">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <ChatMessageComponent key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-lg p-3">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.1s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <ChatInput 
          onSendMessage={handleSendMessage}
          disabled={isLoading}
          placeholder={currentStep === 0 ? "Describe your condition..." : "Ask a follow-up question..."}
        />
      </div>
    </div>
  );
}
